interface Greeting {
  name: string
  language: 'en' | 'de'
}

const HELLO: Record<Greeting['language'], string> = {
  en: 'Hello',
  de: 'Hallo',
}

export function greet({ name, language }: Greeting): string {
  return `${HELLO[language]}, ${name}!`
}

function main(): void {
  console.log(greet({ name: 'world', language: 'en' }))
  console.log(greet({ name: 'Welt', language: 'de' }))
}

main()
