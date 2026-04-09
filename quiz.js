const questions = [
  {
    id: 1,
    text: "有时候你明明对一件事有不同的、负面的看法，但最后没说出来。多数情况下原因是：",
    tag: "维度已隐藏",
    options: ["这种情况较少。", "可能碍于情面或者关系。", "不想让别人知道自己是个阴暗的人。"]
  },
  {
    id: 2,
    text: "我在感情里经常担心被对方抛弃",
    tag: "维度已隐藏",
    options: ["是的", "偶尔", "不是"]
  },
  {
    id: 3,
    text: "恋爱后，对象非常黏人，你作何感想？",
    tag: "维度已隐藏",
    options: ["那很爽了", "都行无所谓", "我更喜欢保留独立空间"]
  },
  {
    id: 4,
    text: "我和人相处主打一个电子围栏，靠太近会自动报警。",
    tag: "维度已隐藏",
    options: ["认同", "中立", "不认同"]
  },
  {
    id: 5,
    text: "我在任何关系里都很重视个人空间",
    tag: "维度已隐藏",
    options: ["我更喜欢依赖与被依赖", "看情况", "是的！（斩钉截铁地说道）"]
  },
  {
    id: 6,
    text: "朋友带了 ta 的朋友一起来玩，你最可能的状态是",
    tag: "维度已隐藏",
    options: ["对“朋友的朋友”天然有点距离感，怕影响二人关系", "看对方，能玩就玩。", "朋友的朋友应该也算我的朋友！要热情聊天"]
  },
  {
    id: 7,
    text: "大多数人是善良的",
    tag: "维度已隐藏",
    options: ["其实邪恶的人心比世界上的病毒更多。", "也许吧。", "是的，我愿相信好人更多。"]
  },
  {
    id: 8,
    text: "我喜欢打破常规，不喜欢被束缚",
    tag: "维度已隐藏",
    options: ["认同", "保持中立", "不认同"]
  },
  {
    id: 9,
    text: "我在不同人面前会表现出不一样的自己",
    tag: "维度已隐藏",
    options: ["不认同", "中立", "认同"]
  },
  {
    id: 10,
    text: "我做事主要为了取得成果和进步，而不是避免麻烦和风险。",
    tag: "维度已隐藏",
    options: ["不认同", "中立", "认同"]
  },
  {
    id: 11,
    text: "你走在街上，一位萌萌的小女孩蹦蹦跳跳地朝你走来（正脸、侧脸看都萌，用 vivo、苹果、华为、OPPO 手机看都萌，实在是非常萌的那种），她递给你一根棒棒糖，此时你作何感想？",
    tag: "维度已隐藏",
    options: ["呜呜她真好真可爱！居然给我棒棒糖！", "一脸普通，作拽头状", "这也许是一种新型诈骗？还是走开为好。"]
  },
  {
    id: 12,
    text: "别人说你执行力强，你内心更接近哪句？",
    tag: "维度已隐藏",
    options: ["我被逼到最后确实执行力超强强。。。", "啊，有时候吧。", "是的，事情本来就该被推进"]
  },
  {
    id: 13,
    text: "我渴望和我信任的人关系密切，熟得像失散多年的亲戚。",
    tag: "维度已隐藏",
    options: ["认同", "中立", "不认同"]
  },
  {
    id: 14,
    text: "我对天发誓，我对待每一份感情都是真认真的！",
    tag: "维度已隐藏",
    options: ["并没有", "也许？", "是的！（问心无愧骄傲脸）"]
  },
  {
    id: 15,
    text: "我内心有真正追求的东西",
    tag: "维度已隐藏",
    options: ["不认同", "中立", "认同"]
  },
  {
    id: 16,
    text: "此题没有题目，请盲选",
    tag: "维度已隐藏",
    options: ["反复思考后感觉应该选A?", "啊，要不选B？", "不会就选C？"]
  },
  {
    id: 17,
    text: "我做事常常有计划，——",
    tag: "维度已隐藏",
    options: ["然而计划不如变化快。", "有时能完成，有时不能。", "我讨厌被打破计划。"]
  },
  {
    id: 18,
    text: "您平时有什么爱好？",
    tag: "补充题",
    options: ["吃喝拉撒", "艺术爱好", "饮酒"]
  },
  {
    id: 19,
    text: "我不仅是屌丝，我还是joker,我还是咸鱼，这辈子没谈过一场恋爱，胆怯又自卑，我的青春就是一场又一场的意淫，每一天幻想着我也能有一个女孩子和我一起压马路，一起逛街，一起玩，现实却是爆了父母金币，读了个烂学校，混日子之后找班上，没有理想，没有目标，没有能力的三无人员，每次看到你能在网上开屏丝的玩笑，我都想哭，我就是地下下的老鼠，透过下水井的缝隙，窥探地上的各种美好，每一次看到这种都是对我心灵的一次伤害，对我生存空间的一次压缩，求求哥们给我们这种小丑一点活路吧，我真的不想在白天把枕巾哭湿一大片",
    tag: "维度已隐藏",
    options: ["我哭了。。", "这是什么。。", "这不是我！"]
  },
  {
    id: 20,
    text: "我做决定比较果断，不喜欢犹豫",
    tag: "维度已隐藏",
    options: ["不认同", "中立", "认同"]
  },
  {
    id: 21,
    text: "我做事通常有目标。",
    tag: "维度已隐藏",
    options: ["不认同", "中立", "认同"]
  },
  {
    id: 22,
    text: "你玩玩《第五人格》（一款刺激的游戏）而结识许多网友，并被邀请线下见面，你的想法是？",
    tag: "维度已隐藏",
    options: ["网上口嗨下就算了，真见面还是有点忘乏。", "见网友也挺好，反正谁来聊我就聊两句。", "我会打扮一番并热情聊天，万一呢，我是说万一呢？"]
  },
  {
    id: 23,
    text: "突然某一天，我意识到人生哪有什么他妈的狗屁意义，人不过是和动物一样被各种欲望支配着，纯纯是被激素控制的东西，饿了就吃，困了就睡，一发情就想交配，我们简直和猪狗一样没什么区别。",
    tag: "维度已隐藏",
    options: ["是这样的。", "也许是，也许不是。", "这简直是胡扯"]
  },
  {
    id: 24,
    text: "你的恋爱对象是一个尊老爱幼，温柔敦厚，洁身自好，光明磊落，大义凛然，能言善辩，口才流利，观察入微，见多识广，博学多才，海人不倦，和蔼可亲，平易近人，心地善良，慈眉善目，积极进取，意气风发，玉树临风，国色天香，倾国倾城，花容月貌的人，此时你会？",
    tag: "维度已隐藏",
    options: ["就算 ta 再优秀我也不会陷入太深。", "会介于A和C之间。", "会非常珍惜 ta，也许会变成恋爱脑。"]
  },
  {
    id: 25,
    text: "快考试了，学校规定必须上晚自习，请假会扣分，但今晚你约了女/男神一起玩《绝地求生：刺激战场》（一款刺激的游戏），你怎么办？",
    tag: "维度已隐藏",
    options: ["翘了！反正就一次！", "干脆请个假吧。", "都快考试了还去啥。"]
  },
  {
    id: 26,
    text: "外人的评价对我来说无所谓。",
    tag: "维度已隐藏",
    options: ["不认同", "中立", "认同"]
  },
  {
    id: 27,
    text: "对象超过5小时没回消息，说自己醉桥了，你会怎么想？",
    tag: "维度已隐藏",
    options: ["拉桥不可能5小时，也许ta隐瞒了我。", "在信任和怀疑之间摇摆。", "也许今天ta真的不太舒服。"]
  },
  {
    id: 28,
    text: "你因便秘坐在马桶上（已长达30分钟），拉不出很难受。此时你更像",
    tag: "维度已隐藏",
    options: ["再坐三十分钟看看，说不定就有了。", "用力拍打自己的屁股并说：“死屁股，快拉呀！”", "使用开塞露，快点拉出来才好。"]
  },
  {
    id: 29,
    text: "我不够好，周围的人都比我优秀",
    tag: "维度已隐藏",
    options: ["确实", "有时", "不是"]
  },
  {
    id: 30,
    text: "我很清楚真正的自己是什么样的",
    tag: "维度已隐藏",
    options: ["不认同", "中立", "认同"]
  },
  {
    id: 31,
    text: "我一定要不断往上爬、变得更厉害",
    tag: "维度已隐藏",
    options: ["不认同", "中立", "认同"]
  }
];

const listEl = document.querySelector("#questionList");
const submitBtn = document.querySelector("#submitBtn");

function renderQuestions() {
  listEl.innerHTML = questions
    .map((q) => {
      const options = q.options
        .map((option, index) => {
          const letter = String.fromCharCode(65 + index);
          return `
            <label class="option-item">
              <input type="radio" name="q-${q.id}" value="${letter}">
              <span class="option-label">
                <span class="option-radio"></span>
                <span class="option-letter">${letter}</span>
                <span class="option-text">${option}</span>
              </span>
            </label>
          `;
        })
        .join("");

      return `
        <article class="question-card">
          <div class="card-top">
            <span class="question-index">第 ${q.id} 题</span>
            <span class="question-dimension">${q.tag}</span>
          </div>
          <p class="question-title">${q.text}</p>
          <div class="option-list">
            ${options}
          </div>
        </article>
      `;
    })
    .join("");
}

function selectedCount() {
  let count = 0;
  for (const q of questions) {
    if (document.querySelector(`input[name="q-${q.id}"]:checked`)) {
      count += 1;
    }
  }
  return count;
}

function updateSubmitState() {
  const done = selectedCount();
  submitBtn.disabled = done !== questions.length;
}

renderQuestions();
updateSubmitState();

listEl.addEventListener("change", updateSubmitState);

submitBtn.addEventListener("click", () => {
  const answers = {};
  for (const q of questions) {
    const picked = document.querySelector(`input[name="q-${q.id}"]:checked`);
    answers[q.id] = picked?.value || "";
  }
  localStorage.setItem("sbti_answers", JSON.stringify(answers));
  alert("提交成功。结果页你可以后续再接入评分逻辑。");
});
