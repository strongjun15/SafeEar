# SafeEar

## Git 커밋 규칙
- 커밋 작성자는 항상 "본인 이름 <이메일>"로 한다. Claude 이름이나 noreply@anthropic.com으로 커밋하지 않는다.
  - 작성자: `Lumos <135141305+strongjun15@users.noreply.github.com>`
- 커밋 메시지에 Co-Authored-By, "Generated with Claude Code" 등 Claude 표시를 넣지 않는다.
- 작성자가 Claude로 된 과거 커밋을 발견하면 목록을 보여주고, 내가 승인한 경우에만 히스토리를 수정하고 강제 푸시한다.

## 브랜치
- 평소 작업은 비공개 저장소 SafeEar-dev의 `develop`에 커밋하고 push한다.
- 완성된 것만 같은 기록 그대로 공개 저장소 SafeEar의 `main`에 push한다. 복사나 cherry-pick은 하지 않는다.
- SafeEar-dev의 `claude/gracious-volta-pi8rk6`는 보관용이다. 문서·테스트·미리보기를 꺼내 볼 때만 쓴다.

## 작업 원칙
- 결정이 안 됐다고 사용자에게 고르게 하는 토글을 만들지 않는다. 값을 하나로 정해 두고, 테스트에서 이상하면 코드에서 바꾼다.
- 수정은 계속 커밋하고 push한다. 맥 폴더로 받는 방법은 사용자가 요청할 때만 안내한다.
