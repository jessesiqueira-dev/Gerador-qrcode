function permittedCharacters(options = {}) {
  const {
    uppercase = true,
    lowercase = true,
    numbers = true,
    special = true,
  } = options;

  let permitted = [];

  if (uppercase) permitted.push(..."ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  if (lowercase) permitted.push(..."abcdefghijklmnopqrstuvwxyz");
  if (numbers) permitted.push(..."0123456789");
  if (special) permitted.push(..."!@#$%^&*()-_=+[]{}|;:,.<>?");

  return permitted;
}

export default permittedCharacters;
