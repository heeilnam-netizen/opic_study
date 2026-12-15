"""claude.ai 아티팩트용 배포 폴더 만들기: python3 artifact/build.py <출력폴더>"""
import os, re, shutil, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = sys.argv[1]
if os.path.exists(out):
    shutil.rmtree(out)
os.makedirs(os.path.join(out, 'js'))
shutil.copytree(os.path.join(root, 'css'), os.path.join(out, 'css'))
for f in os.listdir(os.path.join(root, 'js')):
    shutil.copy(os.path.join(root, 'js', f), os.path.join(out, 'js', f))
shutil.copy(os.path.join(root, 'artifact', 'cloud.js'), os.path.join(out, 'js', 'cloud.js'))
html = open(os.path.join(root, 'index.html'), encoding='utf-8').read()
# 홈 화면 설치(PWA)·서비스 워커 관련 태그 제거
html = re.sub(r'\s*<meta name="(apple-mobile-web-app-[^"]*|mobile-web-app-capable)"[^>]*>', '', html)
html = re.sub(r'\s*<link rel="(manifest|apple-touch-icon|icon)"[^>]*>', '', html)
html = re.sub(r'<title>.*?</title>', '<title>OPIc 최단 합격 스터디</title>\n  <meta name="claude:search" content="영어 초보를 위한 OPIc 시험 준비 앱. 맞춤 합격 전략, 만능 문법과 답변 패턴, 단계별 따라 말하기와 받아쓰기 채점, 실전 모의고사 시뮬레이터, 빈칸 암기 테스트, 잠자리 복습이 있고 학습 기록이 계정별로 자동 저장된다. 영어 말하기 시험 연습장, 스피킹 트레이너.">', html, flags=re.S)
# 앱 스크립트들은 cloud.js가 기록을 불러온 뒤 순서대로 실행
html = re.sub(r'\s*<script src="js/[^"]+"></script>', '', html)
html = re.sub(r'\s*<script>\s*//[^\n]*\n\s*if \(.serviceWorker.*?</script>', '', html, flags=re.S)
html = html.replace('</body>', '  <script src="js/cloud.js"></script>\n</body>')
# 상단에 자동 저장 상태 표시
html = html.replace('<div class="stat-pill" id="mastered-count-badge"', '<div class="stat-pill" id="cloud-pill" title="학습 기록 자동 저장 상태"><span class="stat-label">기록</span><strong class="stat-value" id="cloud-pill-value">☁️ 연결 중…</strong></div>\n          <div class="stat-pill" id="mastered-count-badge"', 1)
open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(html)
print('built', out)
