import useSWR, { mutate } from 'swr'

const INTRO_KEY = 'portfolio:intro-complete'

export function useIntroComplete() {
  return useSWR<boolean>(INTRO_KEY, null, {
    fallbackData: false,
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  })
}

export function completeIntro() {
  void mutate(INTRO_KEY, true, { revalidate: false })
}
