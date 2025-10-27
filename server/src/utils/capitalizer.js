function capitalizeWords(str) {
  return str.toLowerCase().replace(/(^|\s|[-'])\S/g, function (match) {
    return match.toUpperCase()
  })
}

module.exports = { capitalizeWords }