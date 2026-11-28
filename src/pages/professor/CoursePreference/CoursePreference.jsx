import { useEffect, useState } from 'react';
import axios from 'axios';
import searchIcon from '../../../assets/icons/sear.png';
import './CoursePreference.css';

function errorMessage(error) {
  const body = error.response?.data;
  if (typeof body === 'string' && body) return body;
  return body?.message || error.message || '요청에 실패했습니다.';
}

function toPreferenceCourse(course) {
  const link = course.course_curriculum;
  const master = link.master_course_id;

  return {
    ...master,
    id: course.id,
    master_course_id: master.id,
    grade: link.curriculum.grade,
    course_category: link.course_category,
    semester_id: link.curriculum.semester.id,
    section_number: course.section_number,
    major_name: link.curriculum.major.major_name,
  };
}

export default function CoursePreference() {
  const professorId = Number(sessionStorage.getItem('professorId'));
  const [masterCourses, setMasterCourses] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [ranked, setRanked] = useState([]);
  const [semesterId, setSemesterId] = useState(null);
  const [semesterError, setSemesterError] = useState('');
  const [search, setSearch] = useState('');
  const [{ sortBy, descending }, setSort] = useState({ sortBy: 'grade', descending: false });
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!professorId) return;

    const controller = new AbortController();

    async function load() {
      try {
        const [courseRes, bookmarkRes, semesterRes] = await Promise.all([
          axios.get('/api/courses', {
            signal: controller.signal,
          }),
          axios.get('/api/course-preference-bookmarks', {
            params: { professor_id: professorId },
            signal: controller.signal,
          }),
          axios.get('/api/semesters', {
            signal: controller.signal,
          }),
        ]);

        if (controller.signal.aborted) return;

        setBookmarks(bookmarkRes.data);

        const active = semesterRes.data.filter(
          (semester) => semester.semester_status === 'ACTIVE',
        );

        if (active.length !== 1) {
          setSemesterError(
            active.length === 0
              ? '활성 학기가 없어 제출할 수 없습니다.'
              : '활성 학기가 여러 개입니다. 관리자에게 문의해주세요.',
          );
          return;
        }

        const id = active[0].id;

        const availableCourses = courseRes.data
          .map(toPreferenceCourse)
          .filter((course) => course.semester_id === id);

        setMasterCourses(availableCourses);

        try {
          const { data: preferences } = await axios.get('/api/course-preferences', {
            params: {
              professor_id: professorId,
              semester_id: id,
            },
            signal: controller.signal,
          });

          if (controller.signal.aborted) return;

          const saved = preferences
            .filter(
              (row) =>
                row.course.course_curriculum.curriculum.semester.id === id,
            )
            .sort((a, b) => a.priority - b.priority);

          setRanked(saved.map((row) => toPreferenceCourse(row.course)));
          setSemesterId(id);
        } catch (error) {
          if (!controller.signal.aborted) {
            setSemesterError(
              '제출 정보를 불러오지 못했습니다. ' + errorMessage(error),
            );
          }
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setLoadError(
            '과목 목록을 불러오지 못했습니다. ' + errorMessage(error),
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();

    return () => controller.abort();
  }, [professorId]);

  async function toggleBookmark(course) {
    if (busy) return;

    const existing = bookmarks.find(
      (row) => row.master_course.id === course.master_course_id,
    );

    setBusy(true);
    setMessage('');

    try {
      if (existing) {
        await axios.delete('/api/course-preference-bookmarks/' + existing.id);
        setBookmarks((rows) => rows.filter((row) => row.id !== existing.id));
      } else {
        const { data } = await axios.post('/api/course-preference-bookmarks', {
          professor_id: professorId,
          master_course_id: course.master_course_id,
        });
        setBookmarks((rows) => [...rows, data]);
      }
    } catch (error) {
      setMessage('별표 저장 실패: ' + errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  function addRank(course) {
    setRanked((items) => {
      if (items.length >= 6 || items.some((item) => item.id === course.id)) {
        return items;
      }
      return [...items, course];
    });
    setMessage('');
  }

  function removeRank(courseId) {
    setRanked((items) => items.filter((item) => item.id !== courseId));
    setMessage('');
  }

  async function submit() {
    if (!semesterId || !ranked.length || busy) return;

    setBusy(true);
    setMessage('');
    let added = 0;

    try {
      const { data } = await axios.get('/api/course-preferences', {
        params: { professor_id: professorId },
      });
      const saved = data.filter(
        (row) =>
          row.course.course_curriculum.curriculum.semester.id === semesterId,
      );

      const changesSavedRank = saved.some(
        (row) => ranked[row.priority - 1]?.id !== row.course.id,
      );

      if (changesSavedRank)
        {
          setMessage('이미 제출한 과목이나 순위는 이 화면에서 변경할 수 없습니다.');
          return;
        }

      const savedPriorities = new Set(saved.map((row) => row.priority));

      for (const [index, course] of ranked.entries())
        {
          const priority = index + 1;
          if (savedPriorities.has(priority)) continue;

          await axios.post('/api/course-preferences', {
            professor_id: professorId,
            course_id: course.id,
            priority,
          });
          added += 1;
        }

      setMessage(added ? '선호도를 제출했습니다.' : '이미 제출한 순위입니다.');
    } catch (error) {
      const prefix = added ? added + '개 저장 후 제출 실패' : '제출 실패';
      setMessage(prefix + ': ' + errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  if (!professorId) return <p>교수 계정으로 로그인해주세요.</p>;
  if (loading) return <p>과목 정보를 불러오는 중입니다.</p>;
  if (loadError) return <p role="alert">{loadError}</p>;

  const term = search.trim().toLowerCase();
  const categoryOrder = {
    MAJOR_REQUIRED: 1,
    MAJOR_ELECTIVE: 2,
    GENERAL_ELECTIVE: 3,
    FREE_ELECTIVE: 4,
    TEACHER_EDUCATION: 5,
  };

  const sortInfo = new Map();

  for (const course of masterCourses) {
    sortInfo.set(course.id, {
      grade: course.grade,
      category: categoryOrder[course.course_category] ?? Infinity,
    });
  }

  const rankByCourseId = new Map(ranked.map((course, index) => [course.id, index + 1]));
  const starredIds = new Set(bookmarks.map((row) => row.master_course.id));

  const courses = masterCourses.filter((course) =>
    (course.course_code + ' ' + course.course_name).toLowerCase().includes(term),
  ).sort((a, b) => {
    const rankA = rankByCourseId.get(a.id) ?? Infinity;
    const rankB = rankByCourseId.get(b.id) ?? Infinity;

    if (rankA !== rankB) return rankA - rankB;

    const aStarred = starredIds.has(a.master_course_id);
    const bStarred = starredIds.has(b.master_course_id);

    if (aStarred !== bStarred) return aStarred ? -1 : 1;

    if (!aStarred && sortBy !== 'name')
      {
        const left = (sortBy === 'credit' ? a.credit : sortInfo.get(a.id)?.[sortBy]) ?? Infinity;
        const right = (sortBy === 'credit' ? b.credit : sortInfo.get(b.id)?.[sortBy]) ?? Infinity;
        if (left !== right) {
          if (left === Infinity) return 1;
          if (right === Infinity) return -1;
          return descending ? right - left : left - right;
        }
      }

    const byName = a.course_name.localeCompare(b.course_name, 'ko');
    return (!aStarred && sortBy === 'name' && descending ? -byName : byName) ||
      a.course_code.localeCompare(b.course_code);
  });

  const categoryLabels = {
    1: '전공필수',
    2: '전공선택',
    3: '교양',
    4: '자유선택',
    5: '교직',
  };

  function sortHeader(key, label, title) {
    const active = sortBy === key;
    return (
      <th scope="col" title={title} aria-sort={active ? (descending ? 'descending' : 'ascending') : undefined}>
        <button
          type="button"
          className="course-pref-sort-button"
          onClick={() => setSort((current) => ({
            sortBy: key,
            descending: current.sortBy === key && !current.descending,
          }))}>
          {label} <span aria-hidden="true">{active ? (descending ? '↓' : '↑') : '↕'}</span>
        </button>
      </th>
    );
  }

  return (
    <div className="course-pref">
      <header className="course-pref-header">
        <div>
          <h1>과목 선호도 제출</h1>
          <p className="course-pref-description">
            담당을 희망하는 교과목을 1~6순위로 선택하세요. 왼쪽 목록에서 과목을 클릭하면 순위에 추가됩니다.
          </p>
        </div>
      </header>

      {message && <p className="course-pref-message" role="status">{message}</p>}

      <div className="course-pref-columns">
        <section>
          <div className="course-pref-list-header">
            <h2>
              교과목 목록 ({term ? '검색 ' + courses.length + '개 / ' : ''}전체 {masterCourses.length}개)
            </h2>
            <div className="course-pref-search">
              <img src={searchIcon} alt="" />
              <input
                type="search"
                aria-label="교과목 검색"
                placeholder="검색어를 입력해주세요."
                value={search}
                onChange={(event) => setSearch(event.target.value)}/>
            </div>
          </div>

          {!courses.length && <p>표시할 과목이 없습니다.</p>}
          <div className="course-pref-scroll-list" tabIndex={0} role="region" aria-label="교과목 목록">
            <table className="course-pref-table" aria-label="교과목 목록">
              <thead>
                <tr>
                  <th scope="col">교과목 코드</th>
                  {sortHeader('name', '교과목명')}
                  {sortHeader('grade', '학년')}
                  {sortHeader('credit', '학점', '학점-이론-실습')}
                  <th scope="col">선호도</th>
                  {sortHeader('category', '이수구분')}
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => {
                  const rank = rankByCourseId.get(course.id) ?? 0;
                  const isStarred = starredIds.has(course.master_course_id);
                  const { grade, category } = sortInfo.get(course.id) ?? {};

                  return (
                    <tr key={course.id} className={rank ? 'is-ranked' : ''}>
                      <td className="course-pref-code">{course.course_code}</td>
                      <td>
                        <button
                          type="button"
                          className="course-pref-course course-pref-name"
                          disabled={busy || rank > 0 || ranked.length >= 6}
                          onClick={() => addRank(course)}>
                          <strong>
                            {course.course_name}
                            {rank > 0 && <span className="course-pref-rank-label">{rank}순위</span>}
                          </strong>
                          {course.course_en_name && <small lang="en">{course.course_en_name}</small>}
                          <small>{course.major_name} - {course.section_number}분반</small>
                        </button>
                      </td>
                      <td>{Number.isFinite(grade) ? grade + '학년' : '—'}</td>
                      <td title="학점-이론-실습">{course.credit}-{course.lecture}-{course.practice}</td>
                      <td>
                        <button
                          type="button"
                          className={'course-pref-star' + (isStarred ? ' is-starred' : '')}
                          aria-label={course.course_name + ' 즐겨찾기'}
                          aria-pressed={isStarred}
                          disabled={busy}
                          onClick={() => toggleBookmark(course)}>
                          {isStarred ? '★' : '☆'}
                        </button>
                      </td>
                      <td>
                        <span className="course-pref-category" data-category={category}>
                          {categoryLabels[category] ?? '미분류'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <div className="course-pref-list-header">
            <h2>선호도 순위</h2>
          </div>

          {!ranked.length && <p>왼쪽 목록에서 과목을 선택해주세요.</p>}
          <ol className="course-pref-list course-pref-ranked-list">
            {ranked.map((course, index) => (
              <li key={course.id}>
                <span className="course-pref-number">{index + 1}</span>
                <div className="course-pref-ranked-course">
                  <strong>{course.course_name}</strong>
                  <small>{course.major_name} - {course.section_number}분반</small>
                  <small>
                    {course.course_code} · {categoryLabels[sortInfo.get(course.id)?.category] ?? '미분류'} ·{' '}
                    {Number.isFinite(sortInfo.get(course.id)?.grade) ? sortInfo.get(course.id).grade + '학년' : '—'} ·{' '}
                    <span title="학점-이론-실습">{course.credit}-{course.lecture}-{course.practice}</span>
                  </small>
                </div>
                <button
                  type="button"
                  className="course-pref-remove"
                  aria-label={course.course_name + ' 순위에서 삭제'}
                  disabled={busy}
                  onClick={() => removeRank(course.id)}>
                  ×
                </button>
              </li>
            ))}
          </ol>

          <button
            type="button"
            className="course-pref-submit"
            disabled={busy || !semesterId || !ranked.length}
            onClick={submit}>
            선호도 제출하기
          </button>

          {semesterError && <p role="status">{semesterError}</p>}
        </section>
      </div>
    </div>
  );
}
