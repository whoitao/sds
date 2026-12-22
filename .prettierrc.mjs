/** @type {import('prettier').Config} */
export default {
  singleQuote: true,
  semi: true,
  // 现有代码普遍不写行尾逗号，保持一致可减少首次格式化的改动量
  trailingComma: 'none',
  printWidth: 110
};
