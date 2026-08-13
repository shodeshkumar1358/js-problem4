const countHashtags = (caption) => {
  if (typeof caption !== "string") {
    return "Invalid";
  }

  let words = caption.split(" ");
  let withHashTagWords = words.filter((word) => {
    return word.startsWith("#");
  });
  let longestTag = "";
  for (let withHashTagWord of withHashTagWords) {
    let tag = withHashTagWord.slice(1);

    if (tag.length > longestTag.length) {
      longestTag = tag;
    }
  }
  return {
    hashtagCount: withHashTagWords.length,
    longestTag: longestTag,
  };
};
