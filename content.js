/* =========================================================
   Python 教學線上教材內容資料庫 (2026-11-19 ~ 2026-12-24)
   東南科技大學 115-1 (秋)(專)電機一甲 程式設計
   ========================================================= */

window.COURSE_DATA = {
  units: [
    // ==================== 0. 課程總覽 ====================
    {
      id: "overview",
      num: "★",
      section: "入門與環境",
      badge: "課程總覽",
      title: "課程總覽與學習地圖",
      shortTitle: "課程總覽",
      date: "2026-11-19 ~ 12-24",
      subtitle: "透過六週「學生成績管理系統」的實戰演進，從零掌握檔案讀寫、例外處理、函式重構、模組匯入與 CSV 資料處理。",
      keywords: ["總覽", "地圖", "課綱", "成績系統", "範例", "2026"],
      html: `
        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">🗺️ 六週實戰演進地圖（2026-11-19 ~ 2026-12-24）</h3>
            <span class="section-tag">專案導向學習</span>
          </div>
          <p>本教材完整收錄 <strong>115-1 電機一甲《程式設計》</strong> 課程範例。我們從最基礎的文字檔讀寫出發，每週逐步強化同一個「<strong>班級學期成績報表系統</strong>」，最終演進成具備例外防護與模組化架構的專業 Python 專案：</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>上課日期</th>
                  <th>範例檔案</th>
                  <th>核心主題</th>
                  <th>程式演進重點</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>2026-11-19</strong></td>
                  <td><code>t1.py</code></td>
                  <td>File open / write / encoding</td>
                  <td>比較 ASCII、Big5 與 UTF-8 編碼，學會 <code>'w'</code> 覆寫與 <code>'a'</code> 附加模式</td>
                </tr>
                <tr>
                  <td><strong>2026-11-26</strong></td>
                  <td><code>gen.py</code>、<code>sm.py</code></td>
                  <td><code>with open</code> 與 CSV 讀寫</td>
                  <td>自動產生 100 筆模擬成績 <code>scores.csv</code>，逐行解析並計算加權總分</td>
                </tr>
                <tr>
                  <td><strong>2026-12-03</strong></td>
                  <td><code>gen.py</code>、<code>sm.py</code>、<code>report.py</code></td>
                  <td>寫出總分檔 &amp; 初探 <code>try/except</code></td>
                  <td>將計算結果寫入 <code>scores_total.csv</code>，並用 <code>FileNotFoundError</code> 防呆</td>
                </tr>
                <tr>
                  <td><strong>2026-12-10</strong></td>
                  <td><code>grade.py</code>、<code>report.py</code></td>
                  <td>函式化 <code>def</code> 與 <code>raise ValueError</code></td>
                  <td>將重複邏輯封裝為三個函式，並計算班級平均與最高分同學輸出 <code>report.txt</code></td>
                </tr>
                <tr>
                  <td><strong>2026-12-17</strong></td>
                  <td><code>ex.py</code>、<code>im.py</code>、<code>lib/grade.py</code></td>
                  <td>例外處理 &amp; 套件模組匯入</td>
                  <td>整理 <code>lib/grade.py</code> 套件，練習 <code>import ... as ...</code> 與 <code>from ... import ...</code></td>
                </tr>
                <tr>
                  <td><strong>2026-12-24</strong></td>
                  <td><code>cs.py</code>、<code>defex.py</code>、<code>grade.py</code></td>
                  <td><code>csv</code> 模組 &amp; 跨函式例外傳遞</td>
                  <td>改用內建 <code>csv.reader</code> 與串列推導式讀取資料，建立完整錯誤傳遞機制</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">📚 快速跳轉各學習單元</h3>
            <span class="section-tag">點擊卡片開始</span>
          </div>
          <div class="grid-4">
            <div class="card clickable" data-goto="vscode">
              <h4>💻 0. VS Code 與執行</h4>
              <p>安裝設定 Python 擴充套件、開啟資料夾、執行 <code>.py</code> 與終端機指令。</p>
            </div>
            <div class="card clickable" data-goto="file-io">
              <h4>📂 1. File I/O 與編碼</h4>
              <p><code>open()</code>、<code>with</code>、<code>read/write</code>、UTF-8 vs Big5 避雷指南。</p>
            </div>
            <div class="card clickable" data-goto="try-except">
              <h4>🛡️ 2. try / except 例外處理</h4>
              <p>攔截 <code>FileNotFoundError</code>、<code>ZeroDivisionError</code> 與主動 <code>raise</code>。</p>
            </div>
            <div class="card clickable" data-goto="function">
              <h4>🧩 3. Function 函式設計</h4>
              <p>參數傳遞、<code>return</code> 回傳值、重構技巧與 <code>__main__</code> 保護機制。</p>
            </div>
            <div class="card clickable" data-goto="import-module">
              <h4>📦 4. import module 模組</h4>
              <p>標準函式庫 <code>random</code>、自訂模組 <code>lib.grade</code> 與別名匯入。</p>
            </div>
            <div class="card clickable" data-goto="csv-module">
              <h4>📊 5. 使用 csv 模組</h4>
              <p>使用 <code>csv.reader</code> 取代手動 <code>split(',')</code> 並搭配串列推導式。</p>
            </div>
            <div class="card clickable" data-goto="others">
              <h4>✨ 6. 其他實戰語法</h4>
              <p>f-string 格式化、字典與串列、<code>enumerate</code>、<code>next</code> 與 <code>lambda</code>。</p>
            </div>
            <div class="card clickable" data-goto="practice">
              <h4>🎯 7. 互動模擬與測驗</h4>
              <p>線上模擬產生 <code>scores.csv</code> 與報表，並挑戰 8 題課堂隨堂測驗！</p>
            </div>
          </div>
        </section>
      `
    },

    // ==================== 0. VS Code 與執行 Python ====================
    {
      id: "vscode",
      num: "0",
      section: "入門與環境",
      badge: "開發環境",
      title: "使用 VS Code 撰寫與執行 Python",
      shortTitle: "VS Code 與執行 Python",
      date: "課前必備工具",
      subtitle: "手把手教你設定 Visual Studio Code、選擇 Python 直譯器、管理工作資料夾，並用兩種方式正確執行程式碼。",
      keywords: ["VS Code", "vscode", "執行", "終端機", "terminal", "python", "直譯器", "安裝", "工作目錄"],
      html: `
        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">🛠️ 步驟一：安裝 Python 與 VS Code 擴充套件</h3>
            <span class="section-tag">初次設定</span>
          </div>
          <div class="step-list">
            <div class="step-card">
              <div class="step-num">1</div>
              <div class="step-body">
                <h4>安裝 Python 3（Windows 特別注意勾選 PATH）</h4>
                <p>前往 <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">python.org</a> 下載最新版 Python 3。安裝畫面最下方務必勾選 <strong>「Add python.exe to PATH」</strong>，這樣才能在終端機直接輸入 <code>python</code> 指令。</p>
              </div>
            </div>
            <div class="step-card">
              <div class="step-num">2</div>
              <div class="step-body">
                <h4>安裝 VS Code 並加入官方 Python 擴充套件</h4>
                <p>開啟 VS Code，點擊左側「延伸模組（Extensions）」圖示（快捷鍵 <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>X</kbd>），搜尋 <strong>Python</strong>（由 Microsoft 發行）並點擊「安裝」。它會自動提供語法高亮、自動補全與一鍵執行按鈕。</p>
              </div>
            </div>
            <div class="step-card">
              <div class="step-num">3</div>
              <div class="step-body">
                <h4>開啟「專案資料夾」而非單一檔案</h4>
                <p>點擊上方選單 <strong>檔案 (File) → 開啟資料夾 (Open Folder)</strong>，選擇當週的範例資料夾（例如 <code>2026-12-24</code>）。這非常重要！因為程式讀取 <code>scores.csv</code> 或匯入 <code>grade.py</code> 時，會以「目前開啟的資料夾」作為基準路徑。</p>
              </div>
            </div>
            <div class="step-card">
              <div class="step-num">4</div>
              <div class="step-body">
                <h4>確認右下角 Python 直譯器 (Interpreter)</h4>
                <p>打開任意 <code>.py</code> 檔案後，檢查 VS Code 視窗右下角狀態列，應顯示類似 <code>Python 3.13.x</code>。若顯示錯誤或找不到，可按 <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd> 輸入 <code>Python: Select Interpreter</code> 重新選擇。</p>
              </div>
            </div>
          </div>
        </section>

        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">▶️ 步驟二：在 VS Code 執行 Python 的 2 種常用方式</h3>
            <span class="section-tag">實作必學</span>
          </div>
          <div class="grid-2">
            <div class="card">
              <h4>方式 A：點擊右上角「執行 ▶」按鈕（最快）</h4>
              <p>開啟你的 <code>.py</code> 檔案（例如 <code>t1.py</code>），先按 <kbd>Ctrl</kbd> + <kbd>S</kbd> 存檔，再點擊編輯器右上角的 <strong>三角形播放圖示 (Run Python File)</strong>。VS Code 會自動開啟下方終端機並執行該程式。</p>
            </div>
            <div class="card">
              <h4>方式 B：使用內建終端機輸入指令（最推薦）</h4>
              <p>按 <kbd>Ctrl</kbd> + <kbd>\`</kbd>（數字 1 左邊的波浪鍵）或上方選單「終端機 → 新增終端機」，確認目前路徑在正確資料夾後，輸入 <code>python 檔名.py</code> 按 Enter 執行。</p>
            </div>
          </div>

          <div class="code-block" data-lang="bash">
            <div class="code-header">
              <span class="code-file"><span class="code-dots"><span></span><span></span><span></span></span>VS Code PowerShell 終端機常用指令</span>
              <div class="code-actions">
                <button class="code-btn copy-btn">複製指令</button>
              </div>
            </div>
            <pre class="code-pre"><code># 1. 檢查 Python 版本是否安裝成功
python --version

# 2. 切換到指定週次的範例資料夾
cd 2026-12-24

# 3. 列出目前資料夾內的檔案（確認 scores.csv 與 .py 是否都在這裡）
dir

# 4. 執行 Python 程式
python cs.py
python defex.py</code></pre>
          </div>

          <div class="callout warn">
            <strong>⚠️ 初學者最常遇到的 3 個坑（務必檢查！）</strong>
            1. <strong>忘記存檔</strong>：檔案分頁名稱旁邊若出現一個「白色圓點 ●」，代表尚未存檔，執行時跑的是舊程式碼！養成隨時按 <kbd>Ctrl</kbd> + <kbd>S</kbd> 的習慣。<br/>
            2. <strong>路徑不對導致 FileNotFoundError</strong>：如果你的終端機停留在外層資料夾，卻執行 <code>python 2026-11-26/sm.py</code>，程式會去外層找 <code>scores.csv</code> 而報錯。請先 <code>cd 2026-11-26</code> 再執行 <code>python sm.py</code>。<br/>
            3. <strong>中文檔案編碼亂碼</strong>：在 VS Code 右下角可看到檔案編碼（建議維持 <code>UTF-8</code>），程式內讀寫含中文的檔案時也要加上 <code>encoding='utf-8'</code>。
          </div>
        </section>

        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">⌨️ VS Code 高效率快捷鍵速查表</h3>
            <span class="section-tag">提升寫程式速度</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>快捷鍵 (Windows)</th><th>功能說明</th><th>課堂實用情境</th></tr>
              </thead>
              <tbody>
                <tr><td><kbd>Ctrl</kbd> + <kbd>S</kbd></td><td>儲存目前檔案</td><td>執行程式前必按</td></tr>
                <tr><td><kbd>Ctrl</kbd> + <kbd>/</kbd></td><td>單行 / 多行註解切換 (<code>#</code>)</td><td>暫時停用 <code>print(records)</code> 除錯訊息</td></tr>
                <tr><td><kbd>Ctrl</kbd> + <kbd>\`</kbd></td><td>開啟 / 隱藏內建終端機</td><td>輸入 <code>python grade.py</code></td></tr>
                <tr><td><kbd>Tab</kbd> / <kbd>Shift</kbd> + <kbd>Tab</kbd></td><td>增加 / 減少縮排（4 格空白）</td><td>調整 <code>def</code>、<code>for</code>、<code>try</code> 區塊縮排</td></tr>
                <tr><td><kbd>Alt</kbd> + <kbd>↑</kbd> / <kbd>↓</kbd></td><td>整行程式碼上下移動</td><td>快速調整程式碼順序</td></tr>
                <tr><td><kbd>Ctrl</kbd> + <kbd>C</kbd>（在終端機）</td><td>強制中斷正在執行的程式</td><td>不小心寫出無窮迴圈時立刻停止</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      `
    },

    // ==================== 1. File open/write/read/encoding ====================
    {
      id: "file-io",
      num: "1",
      section: "核心教學單元",
      badge: "單元 1 · 檔案存取",
      title: "File open / write / read / encoding",
      shortTitle: "1. File 讀寫與編碼",
      date: "2026-11-19 ~ 12-03",
      subtitle: "學會開啟、寫入、附加與讀取檔案，徹底搞懂 Windows 預設編碼 (Big5/CP950) 與 UTF-8 的差異，以及為什麼推薦使用 with open()。",
      keywords: ["file", "open", "write", "read", "encoding", "utf-8", "big5", "ascii", "with", "close", "t1.py", "gen.py", "sm.py"],
      html: `
        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">1.1 檔案開啟模式與編碼基礎（2026-11-19）</h3>
            <span class="section-tag">2026-11-19 / t1.py</span>
          </div>
          <p>Python 使用內建函式 <code>open(檔名, 模式, encoding='編碼')</code> 來操作檔案。操作完畢後必須呼叫 <code>f.close()</code> 釋放系統資源，否則寫入的內容可能停留在緩衝區而未真正存檔。</p>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>模式 (Mode)</th><th>意義</th><th>檔案不存在時</th><th>檔案已存在時</th></tr>
              </thead>
              <tbody>
                <tr><td><code>'r'</code></td><td>讀取 (Read，預設)</td><td>觸發 <code>FileNotFoundError</code></td><td>從檔案開頭讀取內容</td></tr>
                <tr><td><code>'w'</code></td><td>寫入 (Write)</td><td>自動建立新檔案</td><td><strong>清空原有內容並覆寫！</strong></td></tr>
                <tr><td><code>'a'</code></td><td>附加 (Append)</td><td>自動建立新檔案</td><td>保留原內容，從檔案尾端繼續寫入</td></tr>
              </tbody>
            </table>
          </div>

          <div class="code-block" data-lang="python">
            <div class="code-header">
              <span class="code-file"><span class="code-dots"><span></span><span></span><span></span></span>2026-11-19/t1.py</span>
              <div class="code-actions">
                <button class="code-btn toggle-output-btn">查看輸出檔案</button>
                <button class="code-btn copy-btn">複製程式碼</button>
              </div>
            </div>
            <pre class="code-pre"><code>f=open('ascii.txt','w')
f.write('hello python')
f.close()

f=open('big5.txt','w')
f.write('python程式')
f.close()

f=open('utf8.txt','w',encoding='utf-8')
f.write('python程式')
f.close()

f=open('utf8.txt','a',encoding='utf-8')
f.write('python is good!')
f.close()</code></pre>
            <div class="code-output">
              <div class="code-output-label">執行後產生的 3 個文字檔內容</div>ascii.txt  -> hello python
big5.txt   -> python程式 (以 Windows 繁體中文預設 CP950/Big5 儲存，若用 UTF-8 讀取會變亂碼！)
utf8.txt   -> python程式python is good!  (因為第 13 行用 'a' 模式接續寫入，未加換行符號 \\n)</div>
          </div>

          <!-- Interactive Encoding Lab -->
          <div class="lab-box">
            <h4 style="margin:0 0 8px; color: var(--orange-800);">🔬 互動實驗：為什麼一定要指定 <code>encoding='utf-8'</code>？</h4>
            <p style="margin:0 0 12px; font-size:0.9rem; color:var(--text-secondary);">選擇寫入編碼與讀取編碼，觀察文字 <code>"python程式"</code> 在不同編碼下會發生什麼事：</p>
            <div class="lab-controls">
              <div class="field-group">
                <label for="encWrite">寫入時的編碼</label>
                <select id="encWrite">
                  <option value="utf-8">UTF-8 (推薦跨平台標準)</option>
                  <option value="big5">Big5 / CP950 (Windows 預設)</option>
                </select>
              </div>
              <div class="field-group">
                <label for="encRead">讀取時指定的編碼</label>
                <select id="encRead">
                  <option value="utf-8">UTF-8</option>
                  <option value="big5">Big5 / CP950</option>
                </select>
              </div>
              <button id="encTestBtn" class="btn-orange">測試讀寫結果</button>
            </div>
            <div id="encResult" class="callout tip" style="margin:0;">
              <strong>✅ 編碼一致（UTF-8 → UTF-8）</strong>
              讀取結果：<code>python程式</code>。中文字「程」「式」各佔 3 bytes，跨 Windows / macOS / Linux 完全不亂碼！
            </div>
          </div>
        </section>

        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">1.2 使用 <code>with open()</code> 自動關閉並產生 CSV 資料（2026-11-26）</h3>
            <span class="section-tag">2026-11-26 / gen.py</span>
          </div>
          <p>手動呼叫 <code>f.close()</code> 很容易忘記，或在程式中途報錯時根本沒執行到。實務上強烈推薦使用 <strong><code>with open(...) as f:</code></strong>（Context Manager），離開縮排區塊後 Python 會<strong>自動安全關閉檔案</strong>。</p>

          <div class="code-block" data-lang="python">
            <div class="code-header">
              <span class="code-file"><span class="code-dots"><span></span><span></span><span></span></span>2026-11-26/gen.py</span>
              <div class="code-actions">
                <button class="code-btn toggle-output-btn">查看輸出範例</button>
                <button class="code-btn copy-btn">複製程式碼</button>
              </div>
            </div>
            <pre class="code-pre"><code>import random
filename='scores.csv'
count=100

surnames=['Chen','Lin','Huang','Chang','Lee','Wang','Wu','Liu','Tsai','Yang']
names=['Eric','Marry','Alex','Hellen','Tony','Jane','Tom','Rose','Lisa','Jhon']

with open(filename, 'w', encoding='utf-8') as f:
    f.write('sno,fullname,midterm,finalterm,work\\n')
    for i in range(1, count + 1):
        student_id = f"S{i:03d}"
        full_name = random.choice(surnames) + ' ' + random.choice(names)
        midterm = random.randint(45, 100)
        final = random.randint(45, 100)
        work = random.randint(60, 100)
        f.write(f"{student_id},{full_name},{midterm},{final},{work}\\n")</code></pre>
            <div class="code-output">
              <div class="code-output-label">scores.csv 前 5 行範例</div>sno,fullname,midterm,finalterm,work
S001,Lin Hellen,90,84,78
S002,Wu Eric,89,96,87
S003,Chang Alex,78,81,64
S004,Lee Alex,49,84,82</div>
          </div>
          <div class="callout">
            <strong>💡 重點解析</strong>
            • <code>f"S{i:03d}"</code>：將整數格式化為 3 位數並於左側補 0（如 <code>S001</code> ~ <code>S100</code>）。<br/>
            • 結尾的 <code>\\n</code>：<code>f.write()</code> 不會自動換行，寫入每一筆資料時必須自行加上換行符號 <code>\\n</code>。
          </div>
        </section>

        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">1.3 逐行讀取檔案、解析欄位並寫出總分（2026-11-26 &amp; 12-03）</h3>
            <span class="section-tag">2026-12-03 / sm.py</span>
          </div>
          <p>讀取 <code>scores.csv</code> 時，第一行是欄位名稱（標頭），因此我們用 <code>next(f, None)</code> 先讀掉標頭；接著用 <code>for line_num, line in enumerate(f, 2):</code> 從第 2 行開始逐筆處理，計算加權總分（期中 15% + 期末 15% + 作業 70%）後，寫出新的 <code>scores_total.csv</code>。</p>

          <div class="code-block" data-lang="python">
            <div class="code-header">
              <span class="code-file"><span class="code-dots"><span></span><span></span><span></span></span>2026-12-03/sm.py</span>
              <div class="code-actions">
                <button class="code-btn toggle-output-btn">查看輸出範例</button>
                <button class="code-btn copy-btn">複製程式碼</button>
              </div>
            </div>
            <pre class="code-pre"><code>records=[]
line_num=0
filename='scores.csv'

with open(filename, 'r', encoding='utf-8') as f:
    header=next(f, None)
    if header is None:
        print('File is empty!')

    for line_num, line in enumerate(f, 2):
        text=line.strip()
        if not text:
            continue

        parts = text.split(',')
        if len(parts) != 5:
            print(f'Number of column is wrong in line {line_num}!')

        student_id, name=parts[0],parts[1]
        midterm=float(parts[2])
        final=float(parts[3])
        work=float(parts[4])
        total = midterm * 0.15 + final * 0.15 + work * 0.7

        print(f'{student_id},{name},{midterm},{final},{work},{total:.1f}')
        records.append({
            "sno":student_id,
            "fullname":name,
            "midterm":midterm,
            "finalterm":final,
            "work":work,
            "total":total
        })

with open('scores_total.csv','w',encoding='utf-8') as f:
    f.write('sno,fullname,midterm,finalterm,work,total\\n')
    for r in records:
        sno=r['sno']
        fullname=r['fullname']
        midterm=int(r['midterm'])
        final=int(r['finalterm'])
        work=int(r['work'])
        total=int(r['total'])
        f.write(f'{sno},{fullname},{midterm},{final},{work},{total}\\n')</code></pre>
            <div class="code-output">
              <div class="code-output-label">終端機與 scores_total.csv 輸出</div>S001,Lin Hellen,90.0,84.0,78.0,80.7
S002,Wu Eric,89.0,96.0,87.0,88.6
...
(並產生 scores_total.csv，新增第 6 欄 total)</div>
          </div>
        </section>
      `
    },

    // ==================== 2. try / except ====================
    {
      id: "try-except",
      num: "2",
      section: "核心教學單元",
      badge: "單元 2 · 例外處理",
      title: "例外處理 try / except 與 raise",
      shortTitle: "2. try / except",
      date: "2026-12-03 ~ 12-24",
      subtitle: "區分語法錯誤與執行期例外，學會攔截 FileNotFoundError、ZeroDivisionError，並用 raise 主動拋出客製化錯誤訊息。",
      keywords: ["try", "except", "raise", "FileNotFoundError", "ValueError", "Exception", "ZeroDivisionError", "ex.py", "defex.py", "report.py"],
      html: `
        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">2.1 語法錯誤 (Syntax Error) vs. 執行期例外 (Exception)</h3>
            <span class="section-tag">2026-12-17 / ex.py</span>
          </div>
          <div class="grid-2">
            <div class="card">
              <h4>❌ 語法錯誤 (Syntax Error)</h4>
              <p>違反 Python 文法規則（例如 <code>if 5&gt;3</code> 漏寫冒號 <code>:</code>、縮排錯誤），程式連跑都跑不起來，無法靠 <code>try/except</code> 處理，必須直接修正程式碼。</p>
            </div>
            <div class="card">
              <h4>🛡️ 執行期例外 (Runtime Exception)</h4>
              <p>語法完全正確，但在執行時遇到意外狀況（如除以 0、檔案不存在、字串轉數字失敗）。透過 <code>try...except</code> 可以優雅攔截，避免程式直接當機。</p>
            </div>
          </div>

          <div class="code-block" data-lang="python">
            <div class="code-header">
              <span class="code-file"><span class="code-dots"><span></span><span></span><span></span></span>2026-12-17 &amp; 12-24/ex.py</span>
              <div class="code-actions">
                <button class="code-btn toggle-output-btn">查看執行結果</button>
                <button class="code-btn copy-btn">複製程式碼</button>
              </div>
            </div>
            <pre class="code-pre"><code># syntax error (若漏寫冒號就會在執行前直接報錯)
if 5>3:
    print('5>3')

# exception handler：攔截除以 0 的錯誤
try:
    a=10
    b=5
    c=a/(b-5)
except Exception:
    print('Error')

# 針對特定例外類型 (FileNotFoundError) 進行精準攔截
try:
    with open('test.txt', 'r') as f:
        a = f.read()

except FileNotFoundError:
    print('File not found!')</code></pre>
            <div class="code-output">
              <div class="code-output-label">終端機輸出</div>5>3
Error
File not found!</div>
          </div>
        </section>

        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">2.2 檔案讀寫防呆與主動拋出 <code>raise ValueError</code></h3>
            <span class="section-tag">2026-12-03 &amp; 12-10 / report.py</span>
          </div>
          <p>在 <code>2026-12-03/report.py</code> 中，老師故意將檔名寫成不存在的 <code>'scores-total.csv'</code>（注意是減號不是底線），讓同學實際觀察 <code>except FileNotFoundError:</code> 如何接住錯誤！到了 <code>2026-12-10/report.py</code>，更進一步加入了 <code>raise ValueError(...)</code>，確保沒有學生資料時不會在計算平均分數時發生除以零錯誤。</p>

          <div class="code-block" data-lang="python">
            <div class="code-header">
              <span class="code-file"><span class="code-dots"><span></span><span></span><span></span></span>2026-12-10/report.py（節錄核心例外處理）</span>
              <div class="code-actions">
                <button class="code-btn toggle-output-btn">查看執行結果</button>
                <button class="code-btn copy-btn">複製程式碼</button>
              </div>
            </div>
            <pre class="code-pre"><code>in_file='scores_total.csv'
out_file='report.txt'
records=[]

try:
    with open(in_file, 'r', encoding='utf-8') as f:
        header=next(f, None)
        if header is None:
            print('File is empty!')
        # ... 解析每一列並加入 records ...
except FileNotFoundError:
    print(f'[ERROR] File not found:{in_file}!')

try:
    if records is None or len(records)==0:
        raise ValueError('No student record found!')

    student_num = len(records)
    avg_total = sum(r['total'] for r in records)/student_num
    # ... 寫入 report.txt ...
except FileNotFoundError:
    print(f'[ERROR] File not found:{out_file}!')</code></pre>
            <div class="code-output">
              <div class="code-output-label">當檔案不存在或沒有資料時</div>[ERROR] File not found:scores_total.csv!
ValueError: No student record found!</div>
          </div>
        </section>

        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">2.3 跨函式例外傳遞與捕獲（2026-12-24 進階實戰）</h3>
            <span class="section-tag">2026-12-24 / defex.py + grade.py</span>
          </div>
          <p>當程式拆分成主程式與模組函式後，例外是怎麼傳遞的？看這組經典範例：<code>defex.py</code> 故意讀取不存在的 <code>'data.csv'</code> → <code>grade.read_score_compute_total()</code> 捕捉 <code>FileNotFoundError</code> 後回傳 <code>None</code> → 接著傳給 <code>save_report(None, ...)</code> → 內部主動 <code>raise ValueError('No student record found!')</code> → 最後由外層 <code>defex.py</code> 的 <code>except ValueError as e:</code> 接住並印出錯誤訊息！</p>

          <div class="code-block" data-lang="python">
            <div class="code-header">
              <span class="code-file"><span class="code-dots"><span></span><span></span><span></span></span>2026-12-24/defex.py</span>
              <div class="code-actions">
                <button class="code-btn toggle-output-btn">查看執行結果</button>
                <button class="code-btn copy-btn">複製程式碼</button>
              </div>
            </div>
            <pre class="code-pre"><code>import grade as g

try:
    g.generate_data('test.csv', 300)
    r = g.read_score_compute_total('data.csv')   # 故意給錯檔名，回傳 None
    g.save_report(r,'test-report.txt')           # r 為 None，觸發 ValueError
except ValueError as e:
    print(f'{e}')</code></pre>
            <div class="code-output">
              <div class="code-output-label">終端機輸出</div>[ERROR] File not found: data.csv
No student record found!</div>
          </div>

          <div class="callout tip">
            <strong>✅ 常見內建例外類型速查</strong>
            • <code>FileNotFoundError</code>：找不到指定路徑的檔案<br/>
            • <code>ValueError</code>：資料值不合法（如 <code>int('abc')</code> 或自行 <code>raise ValueError</code>）<br/>
            • <code>ZeroDivisionError</code>：除數為 0（如 <code>10 / (5 - 5)</code>）<br/>
            • <code>IndexError</code>：串列索引超出範圍（如 CSV 某行少了一個欄位）<br/>
            • <code>Exception</code>：所有常見例外的父類別，作為最後防線使用
          </div>
        </section>
      `
    },

    // ==================== 3. Function ====================
    {
      id: "function",
      num: "3",
      section: "核心教學單元",
      badge: "單元 3 · 函式設計",
      title: "函式 (Function) 與模組化重構",
      shortTitle: "3. Function 函式",
      date: "2026-12-10 ~ 12-24",
      subtitle: "將原本分散在 gen.py、sm.py、report.py 的程式碼，重構為三個職責單一、可重複呼叫的函式，並理解 if __name__ == '__main__': 的妙用。",
      keywords: ["function", "def", "return", "__main__", "__name__", "參數", "重構", "grade.py"],
      html: `
        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">3.1 為什麼需要函式？三大功能拆解</h3>
            <span class="section-tag">結構化程式設計</span>
          </div>
          <p>在 11/26 與 12/03，我們寫了三個獨立檔案（<code>gen.py</code>、<code>sm.py</code>、<code>report.py</code>），每次換檔名或學生人數都要進程式裡手動改變數。透過 <code>def</code> 定義函式，我們把資料流程切分成三個清晰步驟：</p>
          <div class="grid-3">
            <div class="card">
              <h4>① generate_data(filename, count)</h4>
              <p><strong>輸入：</strong>檔名、人數<br/><strong>工作：</strong>隨機產生成績並寫入 CSV<br/><strong>回傳：</strong>無（直接寫檔）</p>
            </div>
            <div class="card">
              <h4>② read_score_compute_total(filename)</h4>
              <p><strong>輸入：</strong>成績 CSV 檔名<br/><strong>工作：</strong>讀取並計算每人加權總分<br/><strong>回傳：</strong><code>records</code>（失敗時回傳 <code>None</code>）</p>
            </div>
            <div class="card">
              <h4>③ save_report(records, out_file)</h4>
              <p><strong>輸入：</strong>成績串列、報表檔名<br/><strong>工作：</strong>統計各項平均與最高分同學<br/><strong>回傳：</strong>無（寫入 <code>report.txt</code>）</p>
            </div>
          </div>
        </section>

        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">3.2 完整課堂範例：<code>grade.py</code>（2026-12-24 最終版）</h3>
            <span class="section-tag">2026-12-24 / grade.py</span>
          </div>

          <div class="code-block" data-lang="python">
            <div class="code-header">
              <span class="code-file"><span class="code-dots"><span></span><span></span><span></span></span>2026-12-24/grade.py</span>
              <div class="code-actions">
                <button class="code-btn toggle-output-btn">查看 report.txt 輸出</button>
                <button class="code-btn copy-btn">複製程式碼</button>
              </div>
            </div>
            <pre class="code-pre"><code>import random

def generate_data(filename, count):
    surnames=['Chen','Lin','Huang','Chang','Lee','Wang','Wu','Liu','Tsai','Yang']
    names=['Eric','Marry','Alex','Hellen','Tony','Jane','Tom','Rose','Lisa','Jhon']

    with open(filename, 'w', encoding='utf-8') as f:
        f.write('sno,fullname,midterm,finalterm,work\\n')
        for i in range(1, count + 1):
            student_id = f"S{i:03d}"
            full_name = random.choice(surnames) + ' ' + random.choice(names)
            midterm = random.randint(45, 100)
            final = random.randint(45, 100)
            work = random.randint(60, 100)
            f.write(f"{student_id},{full_name},{midterm},{final},{work}\\n")

def read_score_compute_total(filename):
    records=[]
    line_num=0

    try:
        with open(filename, 'r', encoding='utf-8') as f:
            header=next(f, None)
            if header is None:
                print('File is empty!')

            for line_num, line in enumerate(f, 2):
                text=line.strip()
                if not text:
                    continue

                parts = text.split(',')
                if len(parts) != 5:
                    print(f'Number of column is wrong in line {line_num}!')

                student_id, name=parts[0],parts[1]
                midterm=float(parts[2])
                final=float(parts[3])
                work=float(parts[4])
                total = midterm * 0.15 + final * 0.15 + work * 0.7

                records.append({
                    "sno":student_id,
                    "fullname":name,
                    "midterm":midterm,
                    "finalterm":final,
                    "work":work,
                    "total":total
                })

        return records
    except FileNotFoundError:
        print(f'[ERROR] File not found: {filename}')
        return None

def save_report(records, out_file):
    try:
        if records is None or len(records)==0:
            raise ValueError('No student record found!')
        
        student_num = len(records)
        avg_midterm = sum(r['midterm'] for r in records)/student_num
        avg_finalterm = sum(r['finalterm'] for r in records)/student_num
        avg_work = sum(r['work'] for r in records)/student_num
        avg_total = sum(r['total'] for r in records)/student_num
        top_student = max(records, key=lambda r: r['total'])

        with open(out_file,'w',encoding='utf-8') as f:
            f.write('===== Class Semester Grade Report =====\\n')
            f.write(f'Student Number: {student_num}\\n')
            f.write(f'Avg. Midterm: {avg_midterm:.2f}\\n')
            f.write(f'Avg. Finalterm: {avg_finalterm:.2f}\\n')
            f.write(f'Avg. Work: {avg_work:.2f}\\n')
            f.write(f'Avg. Total: {avg_total:.2f}\\n')
            f.write(f'Top Grade Student: {top_student["fullname"]} ({top_student["sno"]}) - {top_student["total"]:.2f}\\n')
            f.write('=======================================\\n')
    except FileNotFoundError:
        print(f'[ERROR] File not found:{out_file}!')
        raise ValueError(f'[ERROR] File not found:{out_file}!')

if __name__ == "__main__":
    filename='scores.csv'
    out_file='report.txt'

    generate_data(filename, count=200)
    stu_records = read_score_compute_total(filename)
    save_report(stu_records, out_file)</code></pre>
            <div class="code-output">
              <div class="code-output-label">產生的 report.txt 實際內容</div>===== Class Semester Grade Report =====
Student Number: 200
Avg. Midterm: 72.45
Avg. Finalterm: 71.88
Avg. Work: 80.12
Avg. Total: 77.73
Top Grade Student: Chen Eric (S142) - 98.95
=======================================</div>
          </div>
        </section>

        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">3.3 關鍵觀念：<code>if __name__ == "__main__":</code> 與重構避雷</h3>
            <span class="section-tag">必考重點</span>
          </div>
          <div class="grid-2">
            <div class="callout" style="margin:0;">
              <strong>🔑 什麼是 <code>if __name__ == "__main__":</code>？</strong>
              當你直接執行 <code>python grade.py</code> 時，Python 會將內建變數 <code>__name__</code> 設為 <code>"__main__"</code>，於是底下的測試程式會執行。<br/>
              但當別的檔案（如 <code>im.py</code>）透過 <code>import grade</code> 匯入它時，<code>__name__</code> 會是 <code>"grade"</code>，底下的測試程式就<strong>不會被意外執行</strong>！
            </div>
            <div class="callout warn" style="margin:0;">
              <strong>🐛 課堂真實除錯紀錄（12/10 → 12/17）</strong>
              在 <code>2026-12-10/grade.py</code> 初版中，函式 <code>read_score_compute_total(filename)</code> 裡面不小心留了一行 <code>filename='scores.csv'</code>，把傳進來的參數覆蓋掉了！到了 12/17 老師將那行移除，才真正讓函式可以讀取任意指定的檔名（如 <code>test.csv</code>、<code>test2.csv</code>）。
            </div>
          </div>
        </section>
      `
    },

    // ==================== 4. import module ====================
    {
      id: "import-module",
      num: "4",
      section: "核心教學單元",
      badge: "單元 4 · 模組與套件",
      title: "模組匯入 (import module) 與套件結構",
      shortTitle: "4. import module",
      date: "2026-12-17 ~ 12-24",
      subtitle: "學會使用內建模組（如 random）與自己撰寫的模組/套件（grade.py、lib/grade.py），掌握 3 種 import 語法與專案資料夾結構。",
      keywords: ["import", "from", "as", "module", "lib", "random", "package", "__pycache__", "im.py"],
      html: `
        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">4.1 三種常見的 <code>import</code> 匯入方式</h3>
            <span class="section-tag">語法比較</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>語法</th><th>課堂範例</th><th>呼叫方式</th><th>優點與適用時機</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>import 模組</code></td>
                  <td><code>import random</code></td>
                  <td><code>random.randint(45, 100)</code></td>
                  <td>清楚看出函式來源，不會與自己的變數名稱衝突</td>
                </tr>
                <tr>
                  <td><code>import 模組 as 別名</code></td>
                  <td><code>import lib.grade as g</code></td>
                  <td><code>g.generate_data('test.csv', 300)</code></td>
                  <td>模組路徑太長時縮短名稱，兼顧可讀性與簡潔</td>
                </tr>
                <tr>
                  <td><code>from 模組 import 函式</code></td>
                  <td><code>from lib.grade import generate_data, save_report</code></td>
                  <td><code>generate_data('test2.csv', 400)</code></td>
                  <td>直接呼叫函式不用加前綴，但需注意避免同名覆蓋</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">4.2 套件資料夾結構：同層匯入 vs. 子資料夾 <code>lib/</code> 匯入</h3>
            <span class="section-tag">2026-12-17 &amp; 12-24 / im.py</span>
          </div>

          <div class="tabs-bar" data-tabs="import-tabs">
            <button class="tab-btn active" data-tab="imp-lib">2026-12-17（從 lib/ 資料夾匯入）</button>
            <button class="tab-btn" data-tab="imp-same">2026-12-24（從同層目錄匯入）</button>
          </div>

          <div class="tab-panel active" data-panel="imp-lib">
            <p>當專案檔案變多時，我們常把工具模組放進 <code>lib/</code> 子資料夾（結構：<code>2026-12-17/im.py</code> 與 <code>2026-12-17/lib/grade.py</code>），此時匯入路徑使用點號 <code>.</code> 連接：<code>lib.grade</code>。</p>
            <div class="code-block" data-lang="python">
              <div class="code-header">
                <span class="code-file"><span class="code-dots"><span></span><span></span><span></span></span>2026-12-17/im.py</span>
                <div class="code-actions">
                  <button class="code-btn toggle-output-btn">查看輸出檔案</button>
                  <button class="code-btn copy-btn">複製程式碼</button>
                </div>
              </div>
              <pre class="code-pre"><code>import random

for i in range(1, 10):
    r = random.randint(45, 100)
    print(f'{r}')

# 方式一：從 lib 資料夾匯入 grade 模組並取別名 g
import lib.grade as g

g.generate_data('test.csv', 300)
r = g.read_score_compute_total('test.csv')
g.save_report(r,'test-report.txt')

# 方式二：直接從 lib.grade 匯入指定函式
from lib.grade import generate_data,read_score_compute_total,save_report
generate_data('test2.csv', 400)
r = read_score_compute_total('test2.csv')
save_report(r,'test2-report.txt')</code></pre>
              <div class="code-output">
                <div class="code-output-label">執行結果</div>印出 9 個 45~100 的隨機整數，並自動產生：
- test.csv (300 筆) &amp; test-report.txt
- test2.csv (400 筆) &amp; test2-report.txt</div>
            </div>
          </div>

          <div class="tab-panel" data-panel="imp-same">
            <p>如果 <code>grade.py</code> 與 <code>im.py</code> 位在同一個資料夾（如 <code>2026-12-24/</code>），直接寫 <code>import grade as g</code> 即可！</p>
            <div class="code-block" data-lang="python">
              <div class="code-header">
                <span class="code-file"><span class="code-dots"><span></span><span></span><span></span></span>2026-12-24/im.py</span>
                <div class="code-actions">
                  <button class="code-btn copy-btn">複製程式碼</button>
                </div>
              </div>
              <pre class="code-pre"><code>import random

for i in range(1, 10):
    r = random.randint(45, 100)
    print(f'{r}')

import grade as g

g.generate_data('test.csv', 300)
r = g.read_score_compute_total('test.csv')
g.save_report(r,'test-report.txt')

from grade import generate_data,read_score_compute_total,save_report
generate_data('test2.csv', 400)
r = read_score_compute_total('test2.csv')
save_report(r,'test2-report.txt')</code></pre>
            </div>
          </div>

          <div class="callout">
            <strong>📁 VS Code 裡突然出現的 <code>__pycache__</code> 資料夾是什麼？</strong>
            當你 <code>import grade</code> 後，Python 會自動把模組編譯成位元組碼（例如 <code>grade.cpython-313.pyc</code>）存放在 <code>__pycache__</code> 裡，目的是讓下次 <code>import</code> 啟動更快。這是完全正常的系統快取，不需要手動修改，也不用擔心！
          </div>
        </section>
      `
    },

    // ==================== 5. use csv module ====================
    {
      id: "csv-module",
      num: "5",
      section: "核心教學單元",
      badge: "單元 5 · CSV 模組",
      title: "使用 Python 內建 csv 模組處理表格資料",
      shortTitle: "5. use csv module",
      date: "2026-12-24",
      subtitle: "告別容易出錯的手動 strip() 與 split(',')，使用標準函式庫 csv.reader 搭配串列推導式，精簡又安全地讀取與運算 CSV。",
      keywords: ["csv", "csv.reader", "delimiter", "split", "cs.py", "list comprehension", "切片"],
      html: `
        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">5.1 為什麼要用 <code>csv</code> 模組取代 <code>line.split(',')</code>？</h3>
            <span class="section-tag">實務對比</span>
          </div>
          <div class="grid-2">
            <div class="card">
              <h4>🔧 手動解析（11/26 ~ 12/17 寫法）</h4>
              <p>需要自己寫 <code>line.strip()</code> 去換行、<code>text.split(',')</code> 切欄位、處理空行。若某筆欄位值內本身含逗號（如 <code>"Chen, Eric"</code>），<code>split(',')</code> 就會切錯欄位！</p>
            </div>
            <div class="card">
              <h4>🚀 使用 <code>csv</code> 模組（12/24 進階寫法）</h4>
              <p>Python 內建 <code>csv.reader(f, delimiter=',')</code> 自動幫你處理換行、引號包夾的逗號與欄位切割，回傳的每一列直接就是字串串列 <code>list</code>！</p>
            </div>
          </div>
        </section>

        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">5.2 課堂範例解析：<code>2026-12-24/cs.py</code></h3>
            <span class="section-tag">2026-12-24 / cs.py</span>
          </div>
          <p>短短 15 行程式碼，結合了 <strong>自訂模組 <code>grade</code></strong>、<strong>內建 <code>csv</code> 模組</strong>、<strong>串列推導式 (List Comprehension)</strong> 與 <strong>切片 <code>data[1:]</code></strong>！</p>

          <div class="code-block" data-lang="python">
            <div class="code-header">
              <span class="code-file"><span class="code-dots"><span></span><span></span><span></span></span>2026-12-24/cs.py</span>
              <div class="code-actions">
                <button class="code-btn toggle-output-btn">查看執行結果</button>
                <button class="code-btn copy-btn">複製程式碼</button>
              </div>
            </div>
            <pre class="code-pre"><code>import grade as g
import csv

g.generate_data('test.csv', 300)

with open('test.csv', 'r') as f:
    rows = csv.reader(f, delimiter=',')
    data = [row for row in rows]
    # data[0] 是標頭 ['sno', 'fullname', 'midterm', 'finalterm', 'work']
    # data[1:] 跳過標頭，取出第 2, 3, 4 欄並轉為 int
    dt = [[int(r[2]), int(r[3]), int(r[4])] for r in data[1:]]
    print(dt)

    for i in dt:
        total = i[0]*0.15 + i[1]*0.15 + i[2]*0.7
        print(f'{i[0]},{i[1]},{i[2]},{total:.0f}')</code></pre>
            <div class="code-output">
              <div class="code-output-label">終端機輸出範例</div>[[90, 84, 78], [89, 96, 87], [78, 81, 64], ...]
90,84,78,81
89,96,87,89
78,81,64,69
...</div>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>程式碼片段</th><th>逐步拆解說明</th></tr>
              </thead>
              <tbody>
                <tr><td><code>csv.reader(f, delimiter=',')</code></td><td>建立 CSV 讀取器，指定欄位分隔符號為逗號 <code>','</code>（若是 TSV 檔則可改為 <code>'\\t'</code>）。</td></tr>
                <tr><td><code>data = [row for row in rows]</code></td><td>將所有列一次讀入二維串列，每一列都是像 <code>['S001', 'Lin Hellen', '90', '84', '78']</code> 的字串清單。</td></tr>
                <tr><td><code>data[1:]</code></td><td>串列切片：從索引 <code>1</code> 取到結尾，完美跳過索引 <code>0</code> 的欄位標題列！</td></tr>
                <tr><td><code>[int(r[2]), int(r[3]), int(r[4])]</code></td><td>CSV 讀進來的所有欄位預設都是「字串」，必須用 <code>int()</code> 或 <code>float()</code> 轉成數字才能做數學運算。</td></tr>
                <tr><td><code>f'{total:.0f}'</code></td><td>四捨五入至整數位（小數點後 0 位）輸出。</td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout tip">
            <strong>💡 進階補充：寫入 CSV 也能用 <code>csv.writer</code></strong>
            當你需要把資料寫回 CSV 檔時，在 Windows 上建議加上 <code>newline=''</code> 參數（避免每列之間多出空白行）：<br/>
            <code>with open('out.csv', 'w', encoding='utf-8', newline='') as f:</code><br/>
            <code>&nbsp;&nbsp;&nbsp;&nbsp;writer = csv.writer(f)</code><br/>
            <code>&nbsp;&nbsp;&nbsp;&nbsp;writer.writerow(['sno', 'fullname', 'total'])</code>
          </div>
        </section>
      `
    },

    // ==================== 6. 其他核心語法 ====================
    {
      id: "others",
      num: "6",
      section: "核心教學單元",
      badge: "單元 6 · 其他語法",
      title: "其他重要語法與實戰技巧",
      shortTitle: "6. 其他核心語法",
      date: "貫穿 6 週範例",
      subtitle: "整理散落在 2026-11-19 ~ 12-24 課堂範例中的 5 大高頻 Python 語法：f-string、字典串列、迭代器、推導式與 lambda。",
      keywords: ["f-string", "dict", "字典", "lambda", "max", "sum", "enumerate", "next", "comprehension", "推導式", "其他"],
      html: `
        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">6.1 f-string 格式化字串（最常考的格式符號）</h3>
            <span class="section-tag">字串排版</span>
          </div>
          <p>在字串前面加上 <code>f</code>，就能直接在 <code>{}</code> 裡放入變數或運算式，並透過冒號 <code>:</code> 指定格式：</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>範例寫法</th><th>來源檔案</th><th>輸入值範例</th><th>輸出結果</th><th>說明</th></tr>
              </thead>
              <tbody>
                <tr><td><code>f"S{i:03d}"</code></td><td><code>gen.py</code></td><td><code>i = 7</code></td><td><code>S007</code></td><td>整數固定 3 碼，不足左側補 0</td></tr>
                <tr><td><code>f"{total:.1f}"</code></td><td><code>sm.py</code></td><td><code>total = 80.75</code></td><td><code>80.8</code></td><td>浮點數取小數點後 1 位</td></tr>
                <tr><td><code>f"{avg_total:.2f}"</code></td><td><code>grade.py</code></td><td><code>avg_total = 77.6</code></td><td><code>77.60</code></td><td>浮點數固定顯示小數點後 2 位</td></tr>
                <tr><td><code>f"{total:.0f}"</code></td><td><code>cs.py</code></td><td><code>total = 88.6</code></td><td><code>89</code></td><td>浮點數四捨五入取整數（不顯示小數）</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">6.2 字典 (dict) 與 串列包字典 (List of Dicts)</h3>
            <span class="section-tag">資料結構</span>
          </div>
          <p>在 <code>sm.py</code> 與 <code>grade.py</code> 中，我們用「串列裝字典」來表示全班學生資料，這是資料科學與網頁 API (JSON) 最常見的資料結構：</p>
          <div class="code-block" data-lang="python">
            <div class="code-header">
              <span class="code-file"><span class="code-dots"><span></span><span></span><span></span></span>資料結構示意（sm.py / grade.py）</span>
              <div class="code-actions"><button class="code-btn copy-btn">複製程式碼</button></div>
            </div>
            <pre class="code-pre"><code>records = [
    {"sno": "S001", "fullname": "Lin Hellen", "midterm": 90.0, "finalterm": 84.0, "work": 78.0, "total": 80.7},
    {"sno": "S002", "fullname": "Wu Eric",    "midterm": 89.0, "finalterm": 96.0, "work": 87.0, "total": 88.6},
]

# 存取第一筆學生的姓名與總分
print(records[0]["fullname"])   # Lin Hellen
print(records[0]["total"])      # 80.7</code></pre>
          </div>
        </section>

        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">6.3 串列推導式、生成器運算式與 <code>lambda</code> 匿名函式</h3>
            <span class="section-tag">Pythonic 進階技巧</span>
          </div>
          <div class="grid-3">
            <div class="card">
              <h4>⚡ List Comprehension</h4>
              <p>出自 <code>cs.py</code>：<br/><code>dt = [[int(r[2]), int(r[3]), int(r[4])] for r in data[1:]]</code><br/>用一行取代多行 <code>for</code> + <code>append()</code>，更簡潔且執行效率更高。</p>
            </div>
            <div class="card">
              <h4>➕ Generator + sum()</h4>
              <p>出自 <code>grade.py</code>：<br/><code>sum(r['midterm'] for r in records)</code><br/>逐筆取出每位學生的期中分數並加總，不需要額外建立暫存串列。</p>
            </div>
            <div class="card">
              <h4>🏆 max() + lambda</h4>
              <p>出自 <code>grade.py</code>：<br/><code>max(records, key=lambda r: r['total'])</code><br/>告訴 <code>max()</code> 要依據字典中的 <code>'total'</code> 欄位來找出總分最高的那一位學生！</p>
            </div>
          </div>
        </section>

        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">6.4 檔案迭代技巧：<code>next()</code> 與 <code>enumerate()</code></h3>
            <span class="section-tag">行號追蹤</span>
          </div>
          <div class="code-block" data-lang="python">
            <div class="code-header">
              <span class="code-file"><span class="code-dots"><span></span><span></span><span></span></span>跳過標題並精準回報錯誤行號</span>
              <div class="code-actions"><button class="code-btn copy-btn">複製程式碼</button></div>
            </div>
            <pre class="code-pre"><code>with open('scores.csv', 'r', encoding='utf-8') as f:
    # next(f, None)：讀取第 1 行標題；若檔案是空的，回傳 None 而不會觸發 StopIteration 錯誤
    header = next(f, None)

    # enumerate(f, 2)：因為第 1 行已經被讀走了，所以計數器從 2 開始，剛好對應記事本裡的實際行號！
    for line_num, line in enumerate(f, 2):
        parts = line.strip().split(',')
        if len(parts) != 5:
            print(f'Number of column is wrong in line {line_num}!')</code></pre>
          </div>
        </section>
      `
    },

    // ==================== 7. 互動模擬與隨堂測驗 ====================
    {
      id: "practice",
      num: "7",
      section: "實作與評量",
      badge: "單元 7 · 互動演練",
      title: "成績報表模擬器 & 隨堂測驗",
      shortTitle: "7. 互動模擬與測驗",
      date: "即時互動練習",
      subtitle: "不用開電腦也能直接體驗 grade.py 的完整資料流程，並透過 8 題精選課堂測驗檢視學習成效！",
      keywords: ["模擬器", "測驗", "quiz", "練習", "成績", "scores.csv", "report.txt"],
      html: `
        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">🧪 互動模擬器：執行 <code>grade.py</code> 完整流程</h3>
            <span class="section-tag">對應 2026-12-24/grade.py</span>
          </div>
          <p>調整學生人數與成績權重（預設與課堂相同：期中 15%、期末 15%、作業 70%），點擊按鈕即可即時模擬 <code>generate_data()</code> → <code>read_score_compute_total()</code> → <code>save_report()</code>！</p>

          <div class="lab-box">
            <div class="lab-controls">
              <div class="field-group">
                <label for="simCount">學生人數 (count)</label>
                <input type="number" id="simCount" value="100" min="5" max="500" step="5" style="width:110px;" />
              </div>
              <div class="field-group">
                <label for="simW1">期中權重</label>
                <input type="number" id="simW1" value="0.15" min="0" max="1" step="0.05" style="width:90px;" />
              </div>
              <div class="field-group">
                <label for="simW2">期末權重</label>
                <input type="number" id="simW2" value="0.15" min="0" max="1" step="0.05" style="width:90px;" />
              </div>
              <div class="field-group">
                <label for="simW3">作業權重</label>
                <input type="number" id="simW3" value="0.70" min="0" max="1" step="0.05" style="width:90px;" />
              </div>
              <button id="runSimBtn" class="btn-orange">▶ 執行模擬</button>
            </div>

            <div class="sim-output-grid">
              <div class="sim-panel">
                <div class="sim-panel-title">📄 scores.csv（前 12 筆預覽）</div>
                <div id="simCsvOut">點擊「▶ 執行模擬」產生隨機成績資料...</div>
              </div>
              <div class="sim-panel">
                <div class="sim-panel-title">📊 report.txt（班級學期成績報表）</div>
                <div id="simReportOut">等待產生報表...</div>
              </div>
            </div>
          </div>
        </section>

        <section class="content-section">
          <div class="section-header">
            <h3 class="section-title">📝 課堂隨堂測驗（共 8 題）</h3>
            <span class="section-tag" id="quizScoreTag">尚未作答</span>
          </div>
          <div id="quizContainer"></div>
          <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:16px;">
            <button id="submitQuizBtn" class="btn-orange">送出並批改測驗</button>
            <button id="resetQuizBtn" class="nav-pill-btn">重新作答</button>
          </div>
        </section>
      `
    }
  ],

  quiz: [
    {
      q: "1. 在 2026-11-19/t1.py 中，若想在既有檔案尾端「接續寫入」新內容而不清空舊資料，open() 的模式參數應設為何？",
      options: ["'r'", "'w'", "'a'", "'x'"],
      answer: 2,
      explain: "'a' (append) 會保留原本內容並從檔案尾端接續寫入；'w' 則會把原本的檔案內容全部清空覆寫。"
    },
    {
      q: "2. 為什麼讀寫包含中文的檔案時，老師特別強調要加上 encoding='utf-8'？",
      options: [
        "不加的話 Python 無法執行 open()",
        "避免 Windows 預設 Big5/CP950 與跨平台 UTF-8 不一致造成亂碼或解碼錯誤",
        "加上後檔案大小會自動壓縮成一半",
        "只有 .csv 檔案需要，.txt 不需要"
      ],
      answer: 1,
      explain: "Windows 繁體中文環境預設編碼為 CP950 (Big5)，若未統一指定 encoding='utf-8'，在其他環境或工具開啟常會出現亂碼。"
    },
    {
      q: "3. 使用 with open('scores.csv', 'r', encoding='utf-8') as f: 寫法最大的好處是什麼？",
      options: [
        "可以不用寫檔案路徑",
        "會自動將字串轉為整數",
        "離開 with 縮排區塊後會自動呼叫 close() 關閉檔案",
        "會自動忽略 FileNotFoundError"
      ],
      answer: 2,
      explain: "with 語句是 Context Manager，即使區塊內發生例外也能確保檔案被正確關閉，避免資源洩漏。"
    },
    {
      q: "4. 在 sm.py 中，讀完 header = next(f, None) 之後，為什麼迴圈要寫 enumerate(f, 2) 而不是 enumerate(f)？",
      options: [
        "代表每次跳過 2 行讀取",
        "因為第 1 行標題已被讀走，從 2 開始編號才能對齊檔案的真實行號",
        "代表只讀取前 2 筆資料",
        "Python 的 enumerate 預設不支援 1"
      ],
      answer: 1,
      explain: "enumerate(iterable, start) 的第二個參數是起始編號。因為標題佔了第 1 行，資料列從第 2 行開始。"
    },
    {
      q: "5. 關於 2026-12-17/ex.py 中的例外處理，當試圖開啟一個不存在的檔案時，會觸發哪一種例外？",
      options: ["SyntaxError", "ZeroDivisionError", "FileNotFoundError", "KeyError"],
      answer: 2,
      explain: "以 'r' 模式開啟不存在的檔案會觸發 FileNotFoundError；可用 try...except FileNotFoundError: 攔截。"
    },
    {
      q: "6. 在 grade.py 最下方加上 if __name__ == '__main__': 的主要目的是什麼？",
      options: [
        "讓程式碼執行速度變快",
        "防止此檔案被其他程式 import 時，意外執行內部的測試程式碼",
        "這是 Python 定義函式的強制語法",
        "用來宣告全域變數"
      ],
      answer: 1,
      explain: "直接執行時 __name__ 為 '__main__'；被 import 時 __name__ 為模組名稱，因此可以區分「主程式執行」與「被匯入使用」。"
    },
    {
      q: "7. 在 2026-12-17/im.py 中，grade.py 放在 lib 子資料夾內，寫法 import lib.grade as g 後，應如何呼叫 generate_data？",
      options: [
        "generate_data('test.csv', 300)",
        "lib.generate_data('test.csv', 300)",
        "g.generate_data('test.csv', 300)",
        "grade.generate_data('test.csv', 300)"
      ],
      answer: 2,
      explain: "使用 as g 取了別名後，就透過 g.函式名稱() 來呼叫該模組內的函式。"
    },
    {
      q: "8. 在 2026-12-24/cs.py 中，data = [row for row in rows] 讀入整個 CSV 後，程式碼使用 data[1:] 的用意為何？",
      options: [
        "只取第 1 筆學生資料",
        "跳過索引 0 的欄位標題列，取得所有學生資料列",
        "刪除最後一筆資料",
        "將字串自動轉成數字"
      ],
      answer: 1,
      explain: "串列切片 data[1:] 會從索引 1 取到結尾，剛好排除索引 0 的標頭 ['sno','fullname','midterm','finalterm','work']。"
    }
  ]
};
