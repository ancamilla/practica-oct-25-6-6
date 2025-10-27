const base64Convert = (file) => {
  let fileConverted
  if (typeof file === 'object') {
    const matches = file.data.match(/^data:([A-Za-z-+/]+);base64,(.+)$/)
    if (matches.length !== 3) {
      throw new Error('Invalid input string')
    }
    const type = matches[1]
    const data = matches[2]
    const buffer = Buffer.from(data, 'base64')
    fileConverted = {
      buffer,
      type
    }
  }
  return fileConverted
}

module.exports = base64Convert
