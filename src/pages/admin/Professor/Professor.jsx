import { useState, useEffect } from 'react';
import './Professor.css';
import checkedIcon from '../../../assets/icons/check.png';
import uncheckedIcon from '../../../assets/icons/uncheck.png';
import axios from 'axios';

const formatPosition = (position) => {
    switch (position) {
        case 'PROFESSOR':
            return '전임 교수';
        case 'INVITED':
            return '초빙 교수';
        case 'CONCURRENT':
            return '겸임 교수';
        case 'VISITING':
            return '방문 교수';
        case 'EMERITUS':
            return '명예 교수';
        default:
            return position || '미등록';
    }
};

export default function Professor() {
    const [professorList, setProfessorList] = useState([]);
    const [loading, setLoading] = useState(true);

        useEffect(() => {
        const fetchProfessors = async () => {
            try {
                const [usersRes, professorsRes] = await Promise.all([
                    axios.get('/api/users', {
                        params: { role: 'PROFESSOR' },
                    }),
                    axios.get('/api/professors'),
                ]);

                const professorsByUserId = new Map(
                    professorsRes.data.map((professor) => [
                        professor.user.id,
                        professor,
                    ]),
                );

                const rows = usersRes.data.map((user) => {
                    const professor = professorsByUserId.get(user.id);

                    return {
                        id: user.id,
                        user,
                        professorId: professor?.id,
                        position: professor?.position,
                        office: professor?.office,
                        hasSubmitted: null,
                    };
                });

                setProfessorList(rows);

                try {
                    const [preferencesRes, semestersRes] = await Promise.all([
                        axios.get('/api/course-preferences'),
                        axios.get('/api/semesters'),
                    ]);

                    const activeSemesters = semestersRes.data.filter(
                        (semester) => semester.semester_status === 'ACTIVE',
                    );

                    if (activeSemesters.length !== 1) return;

                    const activeSemesterId = activeSemesters[0].id;

                    const submittedProfessorIds = new Set(
                        preferencesRes.data
                            .filter(
                                (preference) =>
                                    preference.course.course_curriculum.curriculum
                                        .semester.id === activeSemesterId,
                            )
                            .map((preference) => preference.professor.id),
                    );

                    setProfessorList(
                        rows.map((row) => ({
                            ...row,
                            hasSubmitted: submittedProfessorIds.has(row.professorId),
                        })),
                    );
                } catch (error) {
                    console.error('Error fetching preferences:', error);
                }
            } catch (error) {
                console.error('Error fetching professors:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfessors();
    }, []);

    if (loading) {
        return <div className="Container">로딩 중...</div>;
    }

    return (
        <div className="Container">
            <div className="Header">
                <div>
                    <h1 className="page_title">교수 현황</h1>
                    <p className="page_subtitle">학과 교수진 정보 및 업무 현황입니다.</p>
                </div>
            </div>

            <div className="table_container">
                <table className="professor_table">
                    <thead>
                        <tr>
                            <th style={{ width: '60px' }}>#</th>
                            <th style={{ width: '25%' }}>교수명</th>
                            <th style={{ width: '20%' }}>직급</th>
                            <th style={{ width: '35%' }}>이메일</th>
                            <th style={{ width: '20%' }}>선호도</th>
                        </tr>
                    </thead>
                    <tbody>
                        {professorList.length > 0 ? (
                            professorList.map((row, index) => (
                                <tr key={row.id}>
                                    <td className="col_id">{String(index + 1).padStart(2, '0')}</td>
                                    <td className="col_professor_info">
                                        <div className="col_name">{row.user?.username}</div>
                                        <div className="col_lab">{row.office}</div>
                                    </td>
                                    <td>{formatPosition(row.position)}</td>
                                    <td>{row.user?.email?.replace(/\s*\[at\]\s*/gi, '@')}</td>
                                    <td>
                                        {row.hasSubmitted === null ? (
                                            <span title="활성 학기 또는 선호도 조회 상태를 확인해주세요">—</span>
                                        ) : (
                                            <img
                                                src={row.hasSubmitted ? checkedIcon : uncheckedIcon}
                                                alt={row.hasSubmitted ? '제출 완료' : '미제출'}
                                                className="status_icon_img"
                                            />
                                        )}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="no_data">
                                    등록된 교수 정보가 없습니다.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}