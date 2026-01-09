const generateUniqueUsername = (name) => {
  const shortName = name.toLowerCase().replace(/\s+/g, '').slice(0, 8);
  const timestamp = Date.now();
  const suffix = `${timestamp}`.slice(-5);
  return `${shortName}@${suffix}`;
};

module.exports = { generateUniqueUsername };
