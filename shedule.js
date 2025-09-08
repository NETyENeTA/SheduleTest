function getWeekDay() {
  return new Date().getDay() - 1;
}

function weekParity(isStartEven = false) {
  const currentYear = new Date().getFullYear();
  const start = new Date(`${currentYear}-09-01`);

  const today = new Date();
  const daysPassed = Math.floor((today - start) / (1000 * 60 * 60 * 24));
  const weeksPassed = Math.floor(daysPassed / 7);

  let weeks = [1, 2]; // 1 - нечетная, 2 - четная
  if (isStartEven) {
    weeks = weeks.reverse(); // Меняем местами
  }

  return weeks[weeksPassed % 2];
}

const Shedue = {
  Lessons: [
    {
      ID: 0,
      Time: "08.30 - 09.50",
    },
    {
      ID: 1,
      Time: "10.00 - 11.20 ",
    },
    {
      ID: 2,
      Time: "11.30 - 12.50 ",
    },
    {
      ID: 3,
      Time: "13.00 - 14.20 ",
    },
    {
      ID: 4,
      Time: "14.30 - 15.50 ",
    },
    {
      ID: 5,
      Time: "16.00 - 17.20 ",
    },
  ],
  Subjects: {
    Subject: {
      Name: "Name of Subject",
      Teacher: "Value of FIO",
      Room: "Name of Room",
      Lesson: "ID of Lesson time",
      Placement: {
        Parity: "[1] ODD or [2] EVEN or [0] All -> Week",
        WeekDay: "Int number of day week",
        ENDS: "IntValue when it ends (weeks)",
        Appear: "List int of weeks, when it appear",
      },
    },
    Value: [
      {
        Name: "пр. Правоведение. Противодействие коррупции",
        Teacher: "доц. 34635 (каф.29)",
        Room: "529 КМК",
        Lesson: 3,
        Placement: {
          Parity: 1,
          WeekDay: 0,
        },
      },

      {
        Name: "л. История России",
        Teacher: "пр.35456 (каф.18)",
        Room: "105 КПА",
        Lesson: 4,
        Placement: {
          Parity: 1,
          WeekDay: 0,
        },
      },

      {
        Name: "пр. Высшая математика",
        Teacher: "пр.34015 (каф.10)",
        Room: "502 КМК",
        Lesson: 3,
        Placement: {
          Parity: 2,
          WeekDay: 0,
        },
      },

      {
        Name: "л. История России",
        Teacher: "пр.35456 (каф.18)",
        Room: "105 КПА",
        Lesson: 4,
        Placement: {
          Parity: 2,
          WeekDay: 0,
        },
      },

      {
        Name: "пр. История России ",
        Teacher: "ст.пр.Айвазян С.А.",
        Room: "519 КМК",
        Lesson: 5,
        Placement: {
          Parity: 2,
          WeekDay: 0,
        },
      },
    ],
  },
};

const Subjects = document.getElementById("list-subjects");

const Subject = document.getElementById("template");
Subject.remove();
Subject.removeAttribute("id");

let data = localStorage.getItem("AllDays");

if (data == null) {
  data = Shedue;
} else {
  data = JSON.parse(data);
}

let parity = weekParity();
let weekDay = getWeekDay();

console.log(parity, weekDay, data, data.Lessons[0]);

for (subject of data.Subjects.Value) {
  if (subject.Placement.WeekDay != weekDay) continue;

  if (subject.Placement.Parity != parity && parity != 0) continue;

  console.log(data.Lessons[subject.Lesson]);

  Subject.children[0].textContent = subject.Name;
  let timePlace = Subject.children[1].children;
  timePlace[0].children[0].textContent = data.Lessons[subject.Lesson].Time;
  timePlace[1].textContent = data.Room;
  Subject.children[2].textContent = subject.Teacher;

  Subjects.append(Subject.cloneNode(true));
}
