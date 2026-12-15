// Đổi video của bài chính ở đây (không cần sửa dữ liệu trong Firestore).
// Cách dùng: thêm một dòng  mã_bài: 'mã_YouTube',
// Mã bài có dạng  level_wTUẦN_oSỐ  (ví dụ: starter_w4_o1 = Starter, tuần 4, video 1).
// Mã YouTube là dãy 11 ký tự sau  watch?v=  (hoặc sau /shorts/).
export const VIDEO_OVERRIDES: Record<string, string> = {
  starter_w4_o1: '8HnlKqzH9oQ',
};

export const applyVideoOverrides = <T extends { id: string; embed_url?: string }>(list: T[]): T[] =>
  list.map((l) =>
    VIDEO_OVERRIDES[l.id] ? { ...l, embed_url: `https://www.youtube.com/embed/${VIDEO_OVERRIDES[l.id]}` } : l
  );
