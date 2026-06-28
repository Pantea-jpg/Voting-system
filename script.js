const poll = new Map();

const addOption = (option) => {
  if (!option) {
    return `Option cannot be empty.`;
  }
  if (!poll.has(option)) {
    poll.set(option, new Set());
    return `Option "${option}" added to the poll.`;
  } else {
    return `Option "${option}" already exists.`;
  }
};

const vote = (option, voterId) => {
  if (!poll.has(option)) {
    return `Option "${option}" does not exist.`;
  } else {
    if (poll.get(option).has(voterId)) {
      return `Voter ${voterId} has already voted for "${option}".`;
    } else {
      poll.get(option).add(voterId);
      return `Voter ${voterId} voted for "${option}".`;
    }
  }
};

const displayResults = () => {
  let result = `Poll Results:`;
  if (poll.size === 0) {
    console.log(`Nothing to display!`);
  } else {
    poll.forEach((value, key) => {
      result += `\n${key}: ${value.size} votes`;
    });
  }
  return result;
};

addOption("Iran");
addOption("Egypt");
addOption("Belgium");

vote("Iran", 1);
vote("Iran", 2);
vote("Belgium", 4);

console.log(displayResults());
