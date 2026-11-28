import './TimetablePre.css';
import { useState } from 'react';
import {useNavigate} from 'react-router-dom';

export default function TimetablePre() {
    const navigate = useNavigate();

    const days = [
        {key: 'MON', label: '월'},
        {key: 'TUE', label: '화'},
        {key: 'WED', label: '수'},
        {key: 'THU', label: '목'},
        {key: 'FRI', label: '금'},
        {key: 'SAT', label: '토'}
    ];

    const courseColors = [
        '#FFB3BA',
        '#FFDFBA',
        '#FFFFBA',
        '#BAFFC9',
        '#BAE1FF',
        '#D7BAFF',
        '#FFBAE1'
    ];

    const buildingData = {
        'IT5호관': {
            '3층': ['342', '345', '348', '351'],
            '2층': ['245', '248', '251'],
            '지하 1층': ['B101','B102']
        },

        'IT4호관': {
            '1층': ['104', '108']
        },

        'E9호관': {
            '5층': ['521']
        },
    };

    const [selectedBuilding, setSelectedBuilding] = useState('IT5호관');
    const [selectedFloor, setSelectedFloor] = useState('3층');

    
    const timetable = [
        {
            id: 1,
            building: 'IT5호관',
            floor: '지하 1층',
            room: 'B101',
            course_name: '알고리즘 개론',
            professor_name: '김철수',
            day_of_week: 'MON',
            start_time: '09:00',
            end_time: '10:30'
        },
        {
            id: 1,
            building: 'IT5호관',
            floor: '지하 1층',
            room: 'B101',
            course_name: '알고리즘 개론',
            professor_name: '김철수',
            day_of_week: 'WED',
            start_time: '10:30',
            end_time: '12:00'
        },

        {
            id: 2,
            building: 'IT5호관',
            floor: '지하 1층',
            room: 'B101',
            course_name: '운영체제',
            professor_name: '박민수',
            day_of_week: 'TUE',
            start_time: '09:00',
            end_time: '10:30'
        },
        {
            id: 2,
            building: 'IT5호관',
            floor: '지하 1층',
            room: 'B101',
            course_name: '운영체제',
            professor_name: '박민수',
            day_of_week: 'THU',
            start_time: '10:30',
            end_time: '12:00'
        },

        {
            id: 3,
            building: 'IT5호관',
            floor: '지하 1층',
            room: 'B101',
            course_name: '컴퓨터구조',
            professor_name: '최민석',
            day_of_week: 'MON',
            start_time: '13:30',
            end_time: '15:00'
        },
        {
            id: 3,
            building: 'IT5호관',
            floor: '지하 1층',
            room: 'B101',
            course_name: '컴퓨터구조',
            professor_name: '최민석',
            day_of_week: 'WED',
            start_time: '15:00',
            end_time: '16:30'
        },

        {
            id: 4,
            building: 'IT5호관',
            floor: '지하 1층',
            room: 'B101',
            course_name: '인공지능',
            professor_name: '이준혁',
            day_of_week: 'TUE',
            start_time: '15:00',
            end_time: '16:30'
        },
        {
            id: 4,
            building: 'IT5호관',
            floor: '지하 1층',
            room: 'B101',
            course_name: '인공지능',
            professor_name: '이준혁',
            day_of_week: 'THU',
            start_time: '16:30',
            end_time: '18:00'
        },


        // ==================================================
        // IT5호관 지하 1층 - B102
        // ==================================================

        {
            id: 5,
            building: 'IT5호관',
            floor: '지하 1층',
            room: 'B102',
            course_name: '자료구조',
            professor_name: '홍길동',
            day_of_week: 'MON',
            start_time: '10:30',
            end_time: '12:00'
        },
        {
            id: 5,
            building: 'IT5호관',
            floor: '지하 1층',
            room: 'B102',
            course_name: '자료구조',
            professor_name: '홍길동',
            day_of_week: 'WED',
            start_time: '09:00',
            end_time: '10:30'
        },

        {
            id: 6,
            building: 'IT5호관',
            floor: '지하 1층',
            room: 'B102',
            course_name: '네트워크',
            professor_name: '김민준',
            day_of_week: 'TUE',
            start_time: '09:00',
            end_time: '10:30'
        },
        {
            id: 6,
            building: 'IT5호관',
            floor: '지하 1층',
            room: 'B102',
            course_name: '네트워크',
            professor_name: '김민준',
            day_of_week: 'THU',
            start_time: '10:30',
            end_time: '12:00'
        },

        {
            id: 7,
            building: 'IT5호관',
            floor: '지하 1층',
            room: 'B102',
            course_name: '소프트웨어공학',
            professor_name: '박준호',
            day_of_week: 'MON',
            start_time: '15:00',
            end_time: '16:30'
        },
        {
            id: 7,
            building: 'IT5호관',
            floor: '지하 1층',
            room: 'B102',
            course_name: '소프트웨어공학',
            professor_name: '박준호',
            day_of_week: 'WED',
            start_time: '16:30',
            end_time: '18:00'
        },

        {
            id: 8,
            building: 'IT5호관',
            floor: '지하 1층',
            room: 'B102',
            course_name: '정보보안',
            professor_name: '김도윤',
            day_of_week: 'TUE',
            start_time: '13:30',
            end_time: '15:00'
        },
        {
            id: 8,
            building: 'IT5호관',
            floor: '지하 1층',
            room: 'B102',
            course_name: '정보보안',
            professor_name: '김도윤',
            day_of_week: 'THU',
            start_time: '15:00',
            end_time: '16:30'
        },


        // ==================================================
        // IT5호관 2층 - 245
        // ==================================================

        {
            id: 9,
            building: 'IT5호관',
            floor: '2층',
            room: '245',
            course_name: '프로그래밍언어',
            professor_name: '이현수',
            day_of_week: 'MON',
            start_time: '09:00',
            end_time: '10:30'
        },
        {
            id: 9,
            building: 'IT5호관',
            floor: '2층',
            room: '245',
            course_name: '프로그래밍언어',
            professor_name: '이현수',
            day_of_week: 'WED',
            start_time: '10:30',
            end_time: '12:00'
        },

        {
            id: 10,
            building: 'IT5호관',
            floor: '2층',
            room: '245',
            course_name: '웹프로그래밍',
            professor_name: '한지우',
            day_of_week: 'TUE',
            start_time: '10:30',
            end_time: '12:00'
        },
        {
            id: 10,
            building: 'IT5호관',
            floor: '2층',
            room: '245',
            course_name: '웹프로그래밍',
            professor_name: '한지우',
            day_of_week: 'THU',
            start_time: '09:00',
            end_time: '10:30'
        },

        {
            id: 11,
            building: 'IT5호관',
            floor: '2층',
            room: '245',
            course_name: '객체지향프로그래밍',
            professor_name: '최유진',
            day_of_week: 'MON',
            start_time: '13:30',
            end_time: '15:00'
        },
        {
            id: 11,
            building: 'IT5호관',
            floor: '2층',
            room: '245',
            course_name: '객체지향프로그래밍',
            professor_name: '최유진',
            day_of_week: 'WED',
            start_time: '15:00',
            end_time: '16:30'
        },

        {
            id: 12,
            building: 'IT5호관',
            floor: '2층',
            room: '245',
            course_name: '클라우드컴퓨팅',
            professor_name: '정우진',
            day_of_week: 'TUE',
            start_time: '15:00',
            end_time: '16:30'
        },
        {
            id: 12,
            building: 'IT5호관',
            floor: '2층',
            room: '245',
            course_name: '클라우드컴퓨팅',
            professor_name: '정우진',
            day_of_week: 'THU',
            start_time: '16:30',
            end_time: '18:00'
        },


        // ==================================================
        // IT5호관 2층 - 248
        // ==================================================

        {
            id: 13,
            building: 'IT5호관',
            floor: '2층',
            room: '248',
            course_name: '수치해석',
            professor_name: '김명영',
            day_of_week: 'MON',
            start_time: '10:30',
            end_time: '12:00'
        },
        {
            id: 13,
            building: 'IT5호관',
            floor: '2층',
            room: '248',
            course_name: '수치해석',
            professor_name: '김명영',
            day_of_week: 'WED',
            start_time: '09:00',
            end_time: '10:30'
        },

        {
            id: 14,
            building: 'IT5호관',
            floor: '2층',
            room: '248',
            course_name: '컴퓨터그래픽스',
            professor_name: '이수현',
            day_of_week: 'TUE',
            start_time: '09:00',
            end_time: '10:30'
        },
        {
            id: 14,
            building: 'IT5호관',
            floor: '2층',
            room: '248',
            course_name: '컴퓨터그래픽스',
            professor_name: '이수현',
            day_of_week: 'THU',
            start_time: '10:30',
            end_time: '12:00'
        },

        {
            id: 15,
            building: 'IT5호관',
            floor: '2층',
            room: '248',
            course_name: '모바일프로그래밍',
            professor_name: '박지훈',
            day_of_week: 'MON',
            start_time: '15:00',
            end_time: '16:30'
        },
        {
            id: 15,
            building: 'IT5호관',
            floor: '2층',
            room: '248',
            course_name: '모바일프로그래밍',
            professor_name: '박지훈',
            day_of_week: 'WED',
            start_time: '16:30',
            end_time: '18:00'
        },

        {
            id: 16,
            building: 'IT5호관',
            floor: '2층',
            room: '248',
            course_name: '빅데이터분석',
            professor_name: '이서연',
            day_of_week: 'TUE',
            start_time: '13:30',
            end_time: '15:00'
        },
        {
            id: 16,
            building: 'IT5호관',
            floor: '2층',
            room: '248',
            course_name: '빅데이터분석',
            professor_name: '이서연',
            day_of_week: 'THU',
            start_time: '15:00',
            end_time: '16:30'
        },


        // ==================================================
        // IT5호관 2층 - 251
        // ==================================================

        // 데이터베이스 - 4시간
        {
            id: 17,
            building: 'IT5호관',
            floor: '2층',
            room: '251',
            course_name: '데이터베이스',
            professor_name: '이영희',
            day_of_week: 'MON',
            start_time: '09:00',
            end_time: '13:00'
        },

        {
            id: 18,
            building: 'IT5호관',
            floor: '2층',
            room: '251',
            course_name: '데이터마이닝',
            professor_name: '박현우',
            day_of_week: 'TUE',
            start_time: '09:00',
            end_time: '10:30'
        },
        {
            id: 18,
            building: 'IT5호관',
            floor: '2층',
            room: '251',
            course_name: '데이터마이닝',
            professor_name: '박현우',
            day_of_week: 'THU',
            start_time: '10:30',
            end_time: '12:00'
        },

        {
            id: 19,
            building: 'IT5호관',
            floor: '2층',
            room: '251',
            course_name: '리눅스시스템',
            professor_name: '정현석',
            day_of_week: 'MON',
            start_time: '15:00',
            end_time: '16:30'
        },
        {
            id: 19,
            building: 'IT5호관',
            floor: '2층',
            room: '251',
            course_name: '리눅스시스템',
            professor_name: '정현석',
            day_of_week: 'WED',
            start_time: '16:30',
            end_time: '18:00'
        },

        {
            id: 20,
            building: 'IT5호관',
            floor: '2층',
            room: '251',
            course_name: '서버프로그래밍',
            professor_name: '이정민',
            day_of_week: 'TUE',
            start_time: '15:00',
            end_time: '16:30'
        },
        {
            id: 20,
            building: 'IT5호관',
            floor: '2층',
            room: '251',
            course_name: '서버프로그래밍',
            professor_name: '이정민',
            day_of_week: 'THU',
            start_time: '16:30',
            end_time: '18:00'
        },


        // ==================================================
        // IT5호관 3층 - 342
        // ==================================================

        {
            id: 21,
            building: 'IT5호관',
            floor: '3층',
            room: '342',
            course_name: '머신러닝',
            professor_name: '정민지',
            day_of_week: 'MON',
            start_time: '09:00',
            end_time: '10:30'
        },
        {
            id: 21,
            building: 'IT5호관',
            floor: '3층',
            room: '342',
            course_name: '머신러닝',
            professor_name: '정민지',
            day_of_week: 'WED',
            start_time: '10:30',
            end_time: '12:00'
        },

        {
            id: 22,
            building: 'IT5호관',
            floor: '3층',
            room: '342',
            course_name: '컴퓨터비전',
            professor_name: '김성현',
            day_of_week: 'TUE',
            start_time: '10:30',
            end_time: '12:00'
        },
        {
            id: 22,
            building: 'IT5호관',
            floor: '3층',
            room: '342',
            course_name: '컴퓨터비전',
            professor_name: '김성현',
            day_of_week: 'THU',
            start_time: '09:00',
            end_time: '10:30'
        },

        {
            id: 23,
            building: 'IT5호관',
            floor: '3층',
            room: '342',
            course_name: '딥러닝',
            professor_name: '이정훈',
            day_of_week: 'MON',
            start_time: '13:30',
            end_time: '15:00'
        },
        {
            id: 23,
            building: 'IT5호관',
            floor: '3층',
            room: '342',
            course_name: '딥러닝',
            professor_name: '이정훈',
            day_of_week: 'WED',
            start_time: '15:00',
            end_time: '16:30'
        },

        {
            id: 24,
            building: 'IT5호관',
            floor: '3층',
            room: '342',
            course_name: '자연어처리',
            professor_name: '박서준',
            day_of_week: 'TUE',
            start_time: '15:00',
            end_time: '16:30'
        },
        {
            id: 24,
            building: 'IT5호관',
            floor: '3층',
            room: '342',
            course_name: '자연어처리',
            professor_name: '박서준',
            day_of_week: 'THU',
            start_time: '16:30',
            end_time: '18:00'
        },


        // ==================================================
        // IT5호관 3층 - 345
        // ==================================================

        // 자바프로그래밍 - 4시간
        {
            id: 25,
            building: 'IT5호관',
            floor: '3층',
            room: '345',
            course_name: '자바프로그래밍',
            professor_name: '김지훈',
            day_of_week: 'TUE',
            start_time: '09:00',
            end_time: '13:00'
        },

        {
            id: 26,
            building: 'IT5호관',
            floor: '3층',
            room: '345',
            course_name: '정보통신개론',
            professor_name: '김동현',
            day_of_week: 'MON',
            start_time: '09:00',
            end_time: '10:30'
        },
        {
            id: 26,
            building: 'IT5호관',
            floor: '3층',
            room: '345',
            course_name: '정보통신개론',
            professor_name: '김동현',
            day_of_week: 'WED',
            start_time: '10:30',
            end_time: '12:00'
        },

        {
            id: 27,
            building: 'IT5호관',
            floor: '3층',
            room: '345',
            course_name: '임베디드시스템',
            professor_name: '최성민',
            day_of_week: 'MON',
            start_time: '15:00',
            end_time: '16:30'
        },
        {
            id: 27,
            building: 'IT5호관',
            floor: '3층',
            room: '345',
            course_name: '임베디드시스템',
            professor_name: '최성민',
            day_of_week: 'WED',
            start_time: '16:30',
            end_time: '18:00'
        },

        {
            id: 28,
            building: 'IT5호관',
            floor: '3층',
            room: '345',
            course_name: '사물인터넷',
            professor_name: '윤지호',
            day_of_week: 'TUE',
            start_time: '15:00',
            end_time: '16:30'
        },
        {
            id: 28,
            building: 'IT5호관',
            floor: '3층',
            room: '345',
            course_name: '사물인터넷',
            professor_name: '윤지호',
            day_of_week: 'THU',
            start_time: '16:30',
            end_time: '18:00'
        },


        // ==================================================
        // IT5호관 3층 - 348
        // ==================================================

        {
            id: 29,
            building: 'IT5호관',
            floor: '3층',
            room: '348',
            course_name: '확률및통계',
            professor_name: '이은지',
            day_of_week: 'MON',
            start_time: '10:30',
            end_time: '12:00'
        },
        {
            id: 29,
            building: 'IT5호관',
            floor: '3층',
            room: '348',
            course_name: '확률및통계',
            professor_name: '이은지',
            day_of_week: 'WED',
            start_time: '09:00',
            end_time: '10:30'
        },

        {
            id: 30,
            building: 'IT5호관',
            floor: '3층',
            room: '348',
            course_name: '선형대수',
            professor_name: '김태현',
            day_of_week: 'TUE',
            start_time: '09:00',
            end_time: '10:30'
        },
        {
            id: 30,
            building: 'IT5호관',
            floor: '3층',
            room: '348',
            course_name: '선형대수',
            professor_name: '김태현',
            day_of_week: 'THU',
            start_time: '10:30',
            end_time: '12:00'
        },

        {
            id: 31,
            building: 'IT5호관',
            floor: '3층',
            room: '348',
            course_name: '데이터사이언스',
            professor_name: '김서준',
            day_of_week: 'MON',
            start_time: '15:00',
            end_time: '16:30'
        },
        {
            id: 31,
            building: 'IT5호관',
            floor: '3층',
            room: '348',
            course_name: '데이터사이언스',
            professor_name: '김서준',
            day_of_week: 'WED',
            start_time: '16:30',
            end_time: '18:00'
        },

        {
            id: 32,
            building: 'IT5호관',
            floor: '3층',
            room: '348',
            course_name: '컴퓨터개론',
            professor_name: '이민호',
            day_of_week: 'TUE',
            start_time: '13:30',
            end_time: '15:00'
        },
        {
            id: 32,
            building: 'IT5호관',
            floor: '3층',
            room: '348',
            course_name: '컴퓨터개론',
            professor_name: '이민호',
            day_of_week: 'THU',
            start_time: '15:00',
            end_time: '16:30'
        },


        // ==================================================
        // IT5호관 3층 - 351
        // ==================================================

        // 프로그래밍 기초설계 - 4시간
        {
            id: 33,
            building: 'IT5호관',
            floor: '3층',
            room: '351',
            course_name: '프로그래밍 기초설계',
            professor_name: '정설희',
            day_of_week: 'WED',
            start_time: '14:00',
            end_time: '18:00'
        },

        {
            id: 34,
            building: 'IT5호관',
            floor: '3층',
            room: '351',
            course_name: 'C프로그래밍',
            professor_name: '김유진',
            day_of_week: 'MON',
            start_time: '09:00',
            end_time: '10:30'
        },
        {
            id: 34,
            building: 'IT5호관',
            floor: '3층',
            room: '351',
            course_name: 'C프로그래밍',
            professor_name: '김유진',
            day_of_week: 'WED',
            start_time: '10:30',
            end_time: '12:00'
        },

        {
            id: 35,
            building: 'IT5호관',
            floor: '3층',
            room: '351',
            course_name: 'UX/UI디자인',
            professor_name: '이지민',
            day_of_week: 'TUE',
            start_time: '10:30',
            end_time: '12:00'
        },
        {
            id: 35,
            building: 'IT5호관',
            floor: '3층',
            room: '351',
            course_name: 'UX/UI디자인',
            professor_name: '이지민',
            day_of_week: 'THU',
            start_time: '09:00',
            end_time: '10:30'
        },

        {
            id: 36,
            building: 'IT5호관',
            floor: '3층',
            room: '351',
            course_name: '게임프로그래밍',
            professor_name: '김동현',
            day_of_week: 'TUE',
            start_time: '15:00',
            end_time: '16:30'
        },
        {
            id: 36,
            building: 'IT5호관',
            floor: '3층',
            room: '351',
            course_name: '게임프로그래밍',
            professor_name: '김동현',
            day_of_week: 'THU',
            start_time: '16:30',
            end_time: '18:00'
        },


        // ==================================================
        // IT4호관 1층 - 104
        // ==================================================

        {
            id: 37,
            building: 'IT4호관',
            floor: '1층',
            room: '104',
            course_name: '소프트웨어개론',
            professor_name: '박지성',
            day_of_week: 'MON',
            start_time: '09:00',
            end_time: '10:30'
        },
        {
            id: 37,
            building: 'IT4호관',
            floor: '1층',
            room: '104',
            course_name: '소프트웨어개론',
            professor_name: '박지성',
            day_of_week: 'WED',
            start_time: '10:30',
            end_time: '12:00'
        },

        {
            id: 38,
            building: 'IT4호관',
            floor: '1층',
            room: '104',
            course_name: '오픈소스SW',
            professor_name: '김준수',
            day_of_week: 'TUE',
            start_time: '10:30',
            end_time: '12:00'
        },
        {
            id: 38,
            building: 'IT4호관',
            floor: '1층',
            room: '104',
            course_name: '오픈소스SW',
            professor_name: '김준수',
            day_of_week: 'THU',
            start_time: '09:00',
            end_time: '10:30'
        },

        {
            id: 39,
            building: 'IT4호관',
            floor: '1층',
            room: '104',
            course_name: '인터넷프로그래밍',
            professor_name: '최현우',
            day_of_week: 'MON',
            start_time: '13:30',
            end_time: '15:00'
        },
        {
            id: 39,
            building: 'IT4호관',
            floor: '1층',
            room: '104',
            course_name: '인터넷프로그래밍',
            professor_name: '최현우',
            day_of_week: 'WED',
            start_time: '15:00',
            end_time: '16:30'
        },

        {
            id: 40,
            building: 'IT4호관',
            floor: '1층',
            room: '104',
            course_name: '정보처리개론',
            professor_name: '정수민',
            day_of_week: 'TUE',
            start_time: '15:00',
            end_time: '16:30'
        },
        {
            id: 40,
            building: 'IT4호관',
            floor: '1층',
            room: '104',
            course_name: '정보처리개론',
            professor_name: '정수민',
            day_of_week: 'THU',
            start_time: '16:30',
            end_time: '18:00'
        },


        // ==================================================
        // IT4호관 1층 - 108
        // ==================================================

        {
            id: 41,
            building: 'IT4호관',
            floor: '1층',
            room: '108',
            course_name: '컴퓨팅사고',
            professor_name: '이정민',
            day_of_week: 'MON',
            start_time: '10:30',
            end_time: '12:00'
        },
        {
            id: 41,
            building: 'IT4호관',
            floor: '1층',
            room: '108',
            course_name: '컴퓨팅사고',
            professor_name: '이정민',
            day_of_week: 'WED',
            start_time: '09:00',
            end_time: '10:30'
        },

        {
            id: 42,
            building: 'IT4호관',
            floor: '1층',
            room: '108',
            course_name: '기초프로그래밍',
            professor_name: '박수진',
            day_of_week: 'TUE',
            start_time: '09:00',
            end_time: '10:30'
        },
        {
            id: 42,
            building: 'IT4호관',
            floor: '1층',
            room: '108',
            course_name: '기초프로그래밍',
            professor_name: '박수진',
            day_of_week: 'THU',
            start_time: '10:30',
            end_time: '12:00'
        },

        {
            id: 43,
            building: 'IT4호관',
            floor: '1층',
            room: '108',
            course_name: '디지털콘텐츠',
            professor_name: '김서연',
            day_of_week: 'MON',
            start_time: '15:00',
            end_time: '16:30'
        },
        {
            id: 43,
            building: 'IT4호관',
            floor: '1층',
            room: '108',
            course_name: '디지털콘텐츠',
            professor_name: '김서연',
            day_of_week: 'WED',
            start_time: '16:30',
            end_time: '18:00'
        },

        {
            id: 44,
            building: 'IT4호관',
            floor: '1층',
            room: '108',
            course_name: 'IT융합개론',
            professor_name: '최지훈',
            day_of_week: 'TUE',
            start_time: '13:30',
            end_time: '15:00'
        },
        {
            id: 44,
            building: 'IT4호관',
            floor: '1층',
            room: '108',
            course_name: 'IT융합개론',
            professor_name: '최지훈',
            day_of_week: 'THU',
            start_time: '15:00',
            end_time: '16:30'
        },


        // ==================================================
        // E9호관 5층 - 521
        // ==================================================

        {
            id: 45,
            building: 'E9호관',
            floor: '5층',
            room: '521',
            course_name: '디자인 설계',
            professor_name: '정설희',
            day_of_week: 'MON',
            start_time: '09:00',
            end_time: '10:30'
        },
        {
            id: 45,
            building: 'E9호관',
            floor: '5층',
            room: '521',
            course_name: '디자인 설계',
            professor_name: '정설희',
            day_of_week: 'WED',
            start_time: '10:30',
            end_time: '12:00'
        },

        {
            id: 46,
            building: 'E9호관',
            floor: '5층',
            room: '521',
            course_name: '캡스톤디자인',
            professor_name: '김태훈',
            day_of_week: 'TUE',
            start_time: '10:30',
            end_time: '12:00'
        },
        {
            id: 46,
            building: 'E9호관',
            floor: '5층',
            room: '521',
            course_name: '캡스톤디자인',
            professor_name: '김태훈',
            day_of_week: 'THU',
            start_time: '09:00',
            end_time: '10:30'
        },

        {
            id: 47,
            building: 'E9호관',
            floor: '5층',
            room: '521',
            course_name: 'VR/AR콘텐츠',
            professor_name: '박서현',
            day_of_week: 'MON',
            start_time: '13:30',
            end_time: '15:00'
        },
        {
            id: 47,
            building: 'E9호관',
            floor: '5층',
            room: '521',
            course_name: 'VR/AR콘텐츠',
            professor_name: '박서현',
            day_of_week: 'WED',
            start_time: '15:00',
            end_time: '16:30'
        },

        {
            id: 48,
            building: 'E9호관',
            floor: '5층',
            room: '521',
            course_name: '메타버스개론',
            professor_name: '이재현',
            day_of_week: 'TUE',
            start_time: '15:00',
            end_time: '16:30'
        },
        {
            id: 48,
            building: 'E9호관',
            floor: '5층',
            room: '521',
            course_name: '메타버스개론',
            professor_name: '이재현',
            day_of_week: 'THU',
            start_time: '16:30',
            end_time: '18:00'
        }
    ];

    const getCourseColor = (id) => {
        return courseColors[(id -1) % courseColors.length];
    };

    const timeToMinutes = (time) => {
        const [hours, minutes] = time.split(':').map(Number);
        return (hours-9) * 60 + minutes;
    };

    const calculateMiniPosition = (startTime, endTime) => {
        const totalMinutes = 13 * 60;
        const start = timeToMinutes(startTime);
        const end = timeToMinutes(endTime);
        return {
            top: `${(start / totalMinutes) * 100}%`,
            height: `${((end - start) / totalMinutes) * 100}%`
        };
    };

    const handleBuildingChange = (building) => {
        setSelectedBuilding(building);
        const floors = Object.keys(buildingData[building]);
        setSelectedFloor(floors[0]);
    };

    const handleRoomClick = (room) => {
        const roomTimetable = timetable.filter(
            (item) =>
                item.building === selectedBuilding &&
                item.floor === selectedFloor &&
                item.room === room
        );
        navigate(`/timetable/${encodeURIComponent(selectedBuilding)}/${encodeURIComponent(selectedFloor)}/${encodeURIComponent(room)}`, {
            state: {
                timetable: roomTimetable
            }
        });
    };

    const rooms = buildingData[selectedBuilding]?.[selectedFloor] || [];

    return (
        <div className="room_timetable_container">
            <div className="room_timetable_header">
                <h1>시간표 관리</h1>
                <p>시간표를 확인하고 관리할 수 있습니다.</p>
            </div>

            <div className="filter_group">
                {Object.keys(buildingData).map((building) => (
                    <button
                        key={building}
                        type="button"
                        className={
                            selectedBuilding === building ? 'filter_btn active' : 'filter_btn'
                        }
                        onClick={() => handleBuildingChange(building)}>
                            {building}
                    </button>
                ))}
            </div>

            <div className="filter_group floor_group">
                {Object.keys(buildingData[selectedBuilding] || {}).map((floor) => (
                    <button
                        key={floor}
                        type="button"
                        className={
                            selectedFloor === floor ? 'filter_btn active' : 'filter_btn'
                        }
                        onClick={() => setSelectedFloor(floor)}>
                            {floor}
                    </button>
                ))}
            </div>

            <div className="room_grid">
                {rooms.map((room) => {
                    const roomTimetable = timetable.filter(
                        (item) =>
                            item.building === selectedBuilding &&
                            item.floor === selectedFloor &&
                            item.room === room
                    );
                return (
                    <div
                        className="room_item"
                        key={room}>
                        <div className = "mini_timetable"
                            onClick={() => handleRoomClick(room)}>
                            <div className="mini_header">
                                {days.map((day) => (
                                    <div className="mini_day_title"
                                    key={day.key}>
                                        {day.label}
                                    </div>
                                ))}
                            </div>

                            <div className="mini_body">
                                <div className="mini_grid_lines">
                                    {Array.from({ length: 13 }).map((_, index) => (
                                        <div
                                            key={index}
                                            className="mini_grid_line">
                                        </div>
                                    ))}
                                </div>

                                {days.map((day) => (
                                    <div
                                        key={day.key}
                                        className="mini_day_column">
                                        {roomTimetable.filter((item) => item.day_of_week === day.key).map((item) => {
                                            const position = calculateMiniPosition(item.start_time, item.end_time);
                                            return (
                                                <div 
                                                    key={`${item.id}-${item.day_of_week}`}
                                                    className="mini_course"
                                                    style={{
                                                        ...position,
                                                        backgroundColor: getCourseColor(item.id)}}
                                                    title={`${item.course_name} / ${item.professor_name}`}>
                                                    <span>
                                                        {item.course_name}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="room_number">
                            {room}
                    </div>
                </div>
                );
            })}
        </div>
    </div>
    );
}