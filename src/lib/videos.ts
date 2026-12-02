// 첫 화면 칠판 바로 아래에 잠깐 띄우는 안내 영상(2026-12-02, 시안 A). 영상 파일은 public/videos/에 두고 이 사이트가 직접 보낸다(외부 요청·쿠키 없음).
// until(서울 날짜)이 지나면 빌드에서 빠지고, 밤새 열어 둔 화면에서도 브라우저가 뺀다. grades: 보일 학년(빈 배열 = 전 학년). 반을 안 고른 기기에는 늘 보인다.
// 다 지난 영상은 이 목록과 public/videos/의 파일을 같이 지운다.
export type NoticeVideo = {
  id: string;
  title: string;
  file: string; // public/ 아래 경로
  poster: string; // public/ 아래 경로, 16:9
  length: string; // 「4분 31초」
  note: string; // 영상 아래 한 줄
  grades: number[];
  until: string; // YYYY-MM-DD, 이날까지 보인다
};

export const VIDEOS: NoticeVideo[] = [
  {
    id: 'exam-2026-2-final',
    title: '기말고사 유의사항 영상',
    file: 'videos/exam-2026-2-final.mp4',
    poster: 'videos/exam-2026-2-final.jpg',
    length: '4분 31초',
    note: '1·2학년 · 12월 7일(월)~9일(수) · 시험 끝나면 사라져요',
    grades: [1, 2],
    until: '2026-12-09',
  },
];

/** 오늘(서울 날짜) 아직 보일 영상. */
export function liveVideos(videos: NoticeVideo[], today: string): NoticeVideo[] {
  return videos.filter((v) => today <= v.until);
}

/** 판의 data-grades 값: 보일 학년을 띄어 쓴 것(빈 배열 = 1 2 3). */
export function videoGrades(v: NoticeVideo): string {
  return (v.grades.length ? v.grades : [1, 2, 3]).join(' ');
}
