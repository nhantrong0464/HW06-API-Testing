// Collection-level pre-request script: gắn X-Student-Id cho MỌI request.
// Đặt biến môi trường `studentId` = MSSV của bạn.
const studentId = pm.environment.get('studentId') || pm.collectionVariables.get('studentId');
if (!studentId) {
  throw new Error('Thiếu biến studentId trong environment');
}
pm.request.headers.upsert({ key: 'X-Student-Id', value: studentId });
console.log(`[X-Student-Id] ${studentId} -> ${pm.request.method} ${pm.request.url.toString()}`);
