import * as fs from 'node:fs'

const inputName = fs.readdirSync('/input')[0]
const input = fs.readFileSync('/input/' + inputName, 'utf8')
const lines = input.slice(input.indexOf('\n') + 1)
const encoded = lines.replace(/([A-Z])\1*/g, (run, letter) => run.length + letter)

fs.writeFileSync('/output/' + inputName.replace(/\.in$/, '.out'), encoded)
