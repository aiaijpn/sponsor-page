'use strict';
const topics = {
  reports: '報告書・週報づくり',
  copying: '見積書や請求書などの転記',
  inbox: '問い合わせの案内や引き継ぎ',
  fees: '毎月のAI料金',
  start: '仕事に合うAIの使い方',
  calendar: '予定と実績の管理'
};
const trials = {
  'manual': '① 手作業を1つラクにする',
  'cost': '② 毎月のAI料金を見直す',
  'use': '③ 自分の仕事に合うAIの使い方を見つける'
};
const params = new URLSearchParams(location.search);
const box = document.querySelector('#line-note');
const link = document.querySelector('#line-open');
const copy = document.querySelector('#line-copy');
const feedback = document.querySelector('#copy-feedback');
const topical = params.get('topic');
const offer = params.get('trial');
if (Object.hasOwn(trials, offer)) {
  box.value = 'お試しの ' + trials[offer] + ' について相談したいです。';
} else if (Object.hasOwn(topics, topical)) {
  box.value = topics[topical] + ' について相談したいです。';
}
const base = 'https://line.me/R/oaMessage/%40816heedb/';
const defaultMessage = '仕事のAI活用について相談したいです。';
function refresh() {
  link.href = base + '?' + encodeURIComponent(box.value.trim() || defaultMessage);
}
box.addEventListener('input', refresh);
refresh();
copy.hidden = false;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(box.value.trim() || defaultMessage);
    feedback.textContent = '文面をコピーしました。LINEに貼り付けて送れます。';
  } catch {
    if (!box.value.trim()) box.value = defaultMessage;
    box.focus();
    box.select();
    feedback.textContent = '文面を選択しました。端末のコピー操作をお使いください。';
  }
});
