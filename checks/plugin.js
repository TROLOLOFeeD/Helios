function constantFolding(babel) {
  const t = babel.types;

  const isLiteral = (node) =>
    t.isNumericLiteral(node) || t.isStringLiteral(node);

  const toLiteral = (value) => {
    if (typeof value === "number") return t.numericLiteral(value);
    if (typeof value === "string") return t.stringLiteral(value);
    return null;
  };

  return {
    name: "constant-folding",
    visitor: {
      BinaryExpression: {
        exit(path) {
          const { left, right, operator } = path.node;

          if (!isLiteral(left) || !isLiteral(right)) return;

          const a = left.value;
          const b = right.value;
          let result;
          switch (operator) {
            case "+":  result = a + b;  break;
            case "-":  result = a - b;  break;
            case "*":  result = a * b;  break;
            case "/":  result = a / b;  break;
            case "%":  result = a % b;  break;
            case "**": result = a ** b; break;
            default: return;
          }

          if (typeof result === "number" && !Number.isFinite(result)) return;

          path.replaceWith(toLiteral(result));
        }
      }
    }
  };
}