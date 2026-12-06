window.TrietHoc = window.TrietHoc || {};
window.TrietHoc.Data = window.TrietHoc.Data || {};

(function () {
  const data = window.TrietHoc.Data;
  const order = new Intl.Collator('vi', { numeric: true });
  const lessons = [
    ...data.LESSONS_PART1,
    ...data.LESSONS_PART2,
    ...data.LESSONS_PART3,
    ...data.LESSONS_PART4,
    ...data.LESSONS_PART5
  ].sort((a, b) => order.compare(a.code, b.code));

  data.getAllLessons = function () {
    return lessons;
  };
})();
