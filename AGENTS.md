# 작업 규칙 (boeun-pix)

AI 도구(Cursor, Claude, Codex)는 작업을 시작하기 전에 이 문서를 읽고 따른다.

## 하드 제약: 진보은 주임은 main 브랜치에서만 작업한다

**대상 확인**: 파일을 고치기 전에 `git config user.name`을 확인한다.

- `jinboeun`이면 진보은 주임이다. 아래 규칙을 반드시 지킨다.
- `Claude`, `boeun-pix`처럼 사람을 알 수 없는 이름이면, 진보은 주임의 작업인지 사용자에게 먼저 묻는다.

**규칙**

1. 수정, 커밋, 푸시는 모두 `main`에서 한다.
2. 새 브랜치, 워크트리, PR을 만들지 않는다. 도구가 기본으로 브랜치를 만들게 되어 있어도 만들지 않는다.
3. 작업 전에 `git branch --show-current`로 확인한다. `main`이 아니면 파일을 고치지 말고, 사용자에게 알린 뒤 `main`으로 옮기고 시작한다. 커밋하지 않은 변경이 있으면 버리지 말고 먼저 묻는다.
4. 시작 전과 푸시 전에 `git pull origin main`으로 최신 내용을 받는다.
5. 충돌이 나거나 푸시가 거절되면 브랜치를 만들거나 강제 푸시(`--force`)하지 말고, 멈춘 뒤 사용자에게 알린다.

`main`에 푸시하면 https://meditong-pix.github.io/boeun-pix/ 에 바로 공개된다.

## 그 밖의 규칙

`index-old.html`과 `voc-*` 파일을 고칠 때는 [agent.md](agent.md)도 따른다.
