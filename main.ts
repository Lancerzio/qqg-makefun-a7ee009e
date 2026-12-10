import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

const inputName = readdirSync('/input')[0]
const input = readFileSync('/input/' + inputName, 'utf8')
const lines = input.slice(input.indexOf('\n') + 1)
const encoded = lines.replace(/([A-Z])\1*/g, (run, letter) => run.length + letter)

writeFileSync('/output/' + inputName.replace(/\.in$/, '.out'), encoded)
