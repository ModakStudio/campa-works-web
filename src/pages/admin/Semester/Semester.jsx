import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import './Semester.css';

const SEMESTER_LABELS = {
    FIRST: '1학기',
    SUMMER: '여름학기',
    SECOND: '2학기',
    WINTER: '겨울학기'
};

const STATUS_LABELS = {
    ACTIVE: '활성',
    INACTIVE: '비활성',
};

const sortSemesters = (semesters) => [...semesters].sort((a, b) => {
    const byYear = b.year - a.year;
    if (byYear !== 0) return byYear;
    const aOrder = a.semester_ === 'FIRST' ? 1 : 2;
    const bOrder = b.semester_ === 'FIRST' ? 1 : 2;
    return aOrder - bOrder;
});

export default function Semester() {
    const [semesters, setSemesters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [savingId, setSavingId] = useState(null);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const loadSemesters = useCallback(async () => {
        const { data } = await axios.get('/api/semesters');
        setSemesters(sortSemesters(data));
    }, []);

    useEffect(() => {
        const fetchSemesters = async () => {
            try {
                await loadSemesters();
            } catch (requestError) {
                setError(requestError.response?.data?.detail || '학기 정보를 불러오지 못했습니다.');
            } finally {
                setLoading(false);
            }
        };

        fetchSemesters();
    }, [loadSemesters]);

    const updateStatus = async (semester, nextStatus) => {
        if (savingId !== null || semester.semester_status === nextStatus) return;

        setSavingId(semester.id);
        setError('');
        setMessage('');

        try {
            if (nextStatus === 'ACTIVE') {
                const otherActiveSemesters = semesters.filter(
                    (item) => item.id !== semester.id && item.semester_status === 'ACTIVE',
                );
                for (const item of otherActiveSemesters) {
                    await axios.patch(`/api/semesters/${item.id}`, { semester_status: 'INACTIVE' });
                }
            }

            await axios.patch(`/api/semesters/${semester.id}`, { semester_status: nextStatus });
            await loadSemesters();
            setMessage(`${semester.year}년 ${SEMESTER_LABELS[semester.semester_] || semester.semester_} 상태를 ${STATUS_LABELS[nextStatus]}으로 변경했습니다.`);
        } catch (requestError) {
            try {
                await loadSemesters();
            } catch {
                // Keep the existing list if refreshing also fails.
            }
            setError(requestError.response?.data?.detail || requestError.response?.data?.message || '상태 변경에 실패했습니다. 다시 시도해주세요.');
        } finally {
            setSavingId(null);
        }
    };

    return (
        <section className="semester-page">
            <header className="semester-page-header">
                <h1 className="page_title">학기 관리</h1>
                <p className="page_subtitle">학년도별 학기와 활성 상태를 관리합니다.</p>
            </header>

            {error && <p className="semester-feedback semester-feedback-error" role="alert">{error}</p>}
            {message && <p className="semester-feedback" role="status">{message}</p>}

            <div className="semester-table-wrap">
                <table className="semester-table">
                    <thead>
                        <tr>
                            <th scope="col">년도</th>
                            <th scope="col">학기</th>
                            <th scope="col">상태</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="3" className="semester-table-empty">학기 정보를 불러오는 중입니다.</td></tr>
                        ) : semesters.length === 0 ? (
                            <tr><td colSpan="3" className="semester-table-empty">등록된 학기가 없습니다.</td></tr>
                        ) : semesters.map((semester) => (
                            <tr key={semester.id}>
                                <td>{semester.year}년</td>
                                <td>{SEMESTER_LABELS[semester.semester_] || semester.semester_}</td>
                                <td>
                                    <select
                                        className={`semester-status-select ${semester.semester_status === 'ACTIVE' ? 'is-active' : ''}`}
                                        aria-label={`${semester.year}년 ${SEMESTER_LABELS[semester.semester_]} 상태`}
                                        value={semester.semester_status}
                                        disabled={savingId !== null}
                                        onChange={(event) => updateStatus(semester, event.target.value)}
                                    >
                                        <option value="ACTIVE">활성</option>
                                        <option value="INACTIVE">비활성</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
