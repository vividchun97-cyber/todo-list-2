// HTML 요소 가져오기
const todoForm = document.querySelector("#todoForm");
const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");
const completionRate = document.querySelector("#completionRate");

// 전체 할 일 중 완료된 할 일의 비율을 화면에 표시한다.
function updateCompletionRate() {
 const total = todoList.children.length;
 const completed = todoList.querySelectorAll(".todo-item.done").length;
 const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
 completionRate.textContent = `완료율: ${percentage}% (${completed}/${total})`;
}

// 새 할 일을 추가했을 때 잠시 보여 줄 이모지 효과를 만든다.
function showAddEmoji() {
 const emoji = document.createElement("div");
 emoji.className = "add-emoji";
 emoji.textContent = "😎👍";
 document.querySelector(".container").appendChild(emoji);

 emoji.addEventListener("animationend", function () {
  emoji.remove();
 });
}

// 기기에 설치된 음성 중 밝은 여성 음성을 우선 선택한다.
function getFemaleEnglishVoice() {
 const voices = window.speechSynthesis.getVoices();
 return voices.find((voice) => /Samantha|Karen|Victoria|Zira|Susan|Google US English/i.test(voice.name))
  || voices.find((voice) => voice.lang.startsWith("en"));
}

// 지정한 문구를 음성으로 재생한다.
function speak(text, options = {}) {
 const message = new SpeechSynthesisUtterance(text);
 message.lang = "en-US";
 message.rate = options.rate || 1;
 message.pitch = options.pitch || 1;

 if (options.femaleVoice) {
  const femaleVoice = getFemaleEnglishVoice();
  if (femaleVoice) {
   message.voice = femaleVoice;
  }
 }

 window.speechSynthesis.cancel();
 window.speechSynthesis.speak(message);
}
// 폼이 제출될 때 실행된다.
todoForm.addEventListener("submit", function (event) {
 // form 태그는 기본적으로 제출 시 화면을 새로고침한다.
 // TodoList에서는 새로고침이 필요 없으므로 기본 동작을 막는다.
 event.preventDefault();

 // 입력값의 앞뒤 공백을 제거한다.
 const todoText = todoInput.value.trim();
 // 입력값이 비어 있으면 경고창을 보여 주고 함수를 종료한다.
 if (todoText === "") {
 alert("할 일을 입력하세요.");
 todoInput.focus();
 return;
 }
 // 입력한 내용을 목록에 추가한다.
 addTodo(todoText);
 // 새 할 일을 추가하면 힘차게 응원한다.
 speak("Let's go!", { rate: 0.85, pitch: 0.7 });
 showAddEmoji();
 // 입력창을 비운다.
 todoInput.value = "";
 // 다시 입력할 수 있도록 입력창에 커서를 둔다.
 todoInput.focus();
});
// 할 일을 화면에 추가하는 함수
function addTodo(todoText) {
 // li 태그를 만든다.
 const todoItem = document.createElement("li");
 todoItem.className = "todo-item";
 // 할 일 내용이 들어갈 span 태그를 만든다.
 const todoTextSpan = document.createElement("span");
 // textContent를 사용하면 입력한 문자를 그대로 표시한다.
 // 예: <h1>테스트</h1>를 입력해도 HTML 태그로 실행되지 않는다.
 todoTextSpan.textContent = todoText;
 // 버튼을 담을 div 태그를 만든다.
 const actionBox = document.createElement("div");
 actionBox.className = "todo-actions";
 // 완료 버튼을 만든다.
 const doneButton = document.createElement("button");
 doneButton.type = "button";
 doneButton.className = "done-button";
 doneButton.textContent = "완료";
 // 삭제 버튼을 만든다.
 const deleteButton = document.createElement("button");
 deleteButton.type = "button";
 deleteButton.className = "delete-button";
 deleteButton.textContent = "삭제";

 // 완료 버튼을 클릭하면 done 클래스를 추가하거나 제거한다.
 doneButton.addEventListener("click", function () {
 todoItem.classList.toggle("done");
 speak("Wow! Amazing!", { rate: 0.9, pitch: 1.35, femaleVoice: true });
 updateCompletionRate();
 });
 // 삭제 버튼을 클릭하면 현재 할 일 항목을 제거한다.
 deleteButton.addEventListener("click", function () {
 speak("Good job!");
 todoItem.remove();
 updateCompletionRate();
 });
 // 완료 버튼과 삭제 버튼을 actionBox 안에 넣는다.
 actionBox.appendChild(doneButton);
 actionBox.appendChild(deleteButton);
 // 할 일 내용과 버튼 영역을 li 안에 넣는다.
 todoItem.appendChild(todoTextSpan);
 todoItem.appendChild(actionBox);
 // 완성된 li를 ul 목록에 추가한다.
 todoList.appendChild(todoItem);
 updateCompletionRate();
}
