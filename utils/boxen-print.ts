import boxen from "boxen";

const boxenPrint = (message: string, title: string, color: string) => {
  console.log(
    boxen(message, {
      title: title,
      titleAlignment: "center",
      borderColor: color,
    }),
  );
};

export { boxenPrint };
