function decideAction(input, input1) {
  if (input === "start") {
    return "Starting the process";
  } else if (input === "stop") {
    return "Stopping the process";
  } else {
    return "Unknown action";
  }
}

//x = decideAction("start"); // "Starting the process"
//y = decideAction("stop"); // "Stopping the process"
//z = decideAction("pause"); // "Unknown action"
//console.log(x);

/*function add (a,b){
  return a + b;
}
add(5, 3); // 8*/
const decideActionArrow = (input) => {
  switch (input) {
    case "start":
      return "Starting the process";
    case "stop":
      return "Stopping the process";
    default:
      return "Unknown action";
  }
};
decideActionArrow("start"); // "Starting the process"
decideActionArrow("stop"); // "Stopping the process"
decideActionArrow("pause"); // "Unknown action"

const decideResult = (marks) => {
  if (marks >= 90) {
    return "Grade: A";
  } else if (marks >= 80) {
    return "Grade: B";
  } else {
    return "Grade: C or lower";
  }
};
