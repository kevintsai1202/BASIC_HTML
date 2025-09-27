// 產生示範人員資料
function generatePeople(count = 20) {
  const firstNames = ["建明","怡君","志強","雅文","子軒","家瑋","佩蓉","宗翰","欣怡","品瑄"];
  const lastNames = ["陳","林","黃","張","李","劉","吳","許","蔡","鄭"];
  const depts = ["工程部","人資部","行銷部","財務部","客服部"];
  const titles = ["工程師","資深工程師","經理","專員","主管"];
  const people = [];
  for (let i = 0; i < count; i++) {
    const name = lastNames[Math.floor(Math.random() * lastNames.length)] + firstNames[Math.floor(Math.random() * firstNames.length)];
    const acct = (name.normalize('NFKC') + Math.floor(100 + Math.random() * 900)).replace(/\s+/g, '');
    const dept = depts[Math.floor(Math.random() * depts.length)];
    const title = titles[Math.floor(Math.random() * titles.length)];
    const email = acct.toLowerCase() + '@example.com';
    people.push({ name, account: acct, email, dept, title });
  }
  return people;
}

// 渲染表格
function renderTable(people) {
  const tbody = document.querySelector('#accountsTable tbody');
  tbody.innerHTML = '';
  if (!people || people.length === 0) {
    document.getElementById('emptyState').hidden = false;
    return;
  }
  document.getElementById('emptyState').hidden = true;
  people.forEach((p, idx) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td>${p.name}</td>
      <td>${p.account}</td>
      <td>${p.email}</td>
      <td><span class="badge badge-dept">${p.dept}</span></td>
      <td>${p.title}</td>
    `;
    tbody.appendChild(tr);
  });
}

// 填充部門下拉
function populateDepartments(people) {
  const sel = document.getElementById('departmentFilter');
  const depts = [...new Set(people.map(p => p.dept))];
  // clear existing options except first
  sel.querySelectorAll('option:not(:first-child)').forEach(o => o.remove());
  depts.forEach(d => {
    const opt = document.createElement('option');
    opt.value = d; opt.textContent = d;
    sel.appendChild(opt);
  });
}

// 搜尋與篩選
function applyFilters(data) {
  const q = document.getElementById('search').value.trim().toLowerCase();
  const dept = document.getElementById('departmentFilter').value;
  let result = data.filter(p => {
    const hay = `${p.name} ${p.account} ${p.email} ${p.dept} ${p.title}`.toLowerCase();
    const matchQ = q === '' || hay.includes(q);
    const matchDept = dept === '' || p.dept === dept;
    return matchQ && matchDept;
  });
  renderTable(result);
}

// 事件與初始化
let currentData = [];

function init() {
  currentData = generatePeople(30);
  populateDepartments(currentData);
  renderTable(currentData);
  // 事件
  document.getElementById('search').addEventListener('input', () => applyFilters(currentData));
  document.getElementById('departmentFilter').addEventListener('change', () => applyFilters(currentData));
  document.getElementById('refreshBtn').addEventListener('click', () => {
    currentData = generatePeople(30);
    populateDepartments(currentData);
    applyFilters(currentData);
  });
}

// 啟動
window.addEventListener('DOMContentLoaded', init);
