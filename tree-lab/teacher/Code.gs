/**
 * Tree Growth Investigation Lab: receives student submissions and adds one row per submission.
 * Setup: open the response Sheet, Extensions > Apps Script, paste this file, then
 * Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone. Copy the /exec URL.
 */
const COLS = ["period","n1","n2","n3","exName","lang","groupRateOK","exitRateOK","trialCount","trialsCorrect",
  "r1","r2","r3","pred","predYear","predWhy","estY","estF","refl","trials","pattern",
  "recRate","recTime","evT","evG","rejRate","rejWhy","whyBest","part1","part2","part3",
  "e1","e2","e3","e4","e5","sid"];
const HEAD = ["Timestamp","Period","Student 1","Student 2","Student 3","Exit ticket name","Language",
  "Group rate meets goal?","Exit rate meets goal?","Trials recorded","Trials judged correctly",
  "1st Read","2nd Read","3rd Read","Prediction","Predicted year","Prediction why","Graph estimate: year","Graph estimate: feet","Reflection",
  "Trials","Pattern noticed","Group rate","Group meeting time","Table evidence","Graph evidence","Rejected rate","Why rejected","Why best",
  "Student 1 sentence","Student 2 sentence","Student 3 sentence",
  "Exit 1: meaning of (12, 21)","Exit 2: chosen rate","Exit 3: graph/table support","Exit 4: equation","Exit 5: why 1.5 never","Device session id"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sh.getLastRow() === 0) { sh.appendRow(HEAD); sh.setFrozenRows(1); }
    const clean = v => {
      let s = String(v == null ? "" : v).slice(0, 5000);
      return /^[=+\-@]/.test(s) ? "'" + s : s;   // student text is never run as a formula
    };
    sh.appendRow([new Date()].concat(COLS.map(k => clean(d[k]))));
    return ContentService.createTextOutput("ok");
  } catch (err) {
    return ContentService.createTextOutput("error");
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return ContentService.createTextOutput("Tree Lab receiver is running."); }
