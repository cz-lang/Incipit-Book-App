
import { Book, QuizOption } from './types';

export const MOCK_BOOKS: Book[] = [
  {
    id: '1',
    title: "L'amica geniale",
    author: "Elena Ferrante",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA2_mQmp_5FyjhiRsRIhsA6PSiAVVQo50ZH4UC9XxfCm1MtvOSzflRbsbXKOPfsTkt0FbvBNIOFVN2pcrSHWFs9iq4CsEOt7BZP8hNnXQyMope1eIhk22whqLLIbAe_4hMVKRIh3imKgVcUG1galmbaf4yAdRI44OLFjxyXoJe5enAnqQF3LfqZFDfSi-YoI4tBNV5JdKFG89QaaqU9ZXPND_x6Kw3bdfCIk1er7CQwEIY8jWKz7r_BfdLP9Cr_Au-iahziVJo2nTaR",
    pages: 320,
    rating: 4.7,
    description: "Una storia intensa di amicizia femminile che dura tutta la vita, ambientata in una Napoli vibrante e difficile.",
    isRead: false
  },
  {
    id: '2',
    title: "Il nome della rosa",
    author: "Umberto Eco",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHihnbo7DuKnXZexevg5Ztf3c3XTrM7VR1I-DLzRT9NPGFPhsqXzW2WMiaaMY-2AKRlV1sOT9_5wBAd8ViSOxlqA65kGXMyzcqec4OBV95nlR_LHPLKj4TiN-xNY-vx1B7vvHQmQ53gyQijkO__Xn1VHwmFa4MNoYThZzWBUOltGOwV_Ut6CNoCXpuAbs206fNDo7xLvdXGTJ67e6tXnacH13BG_M16pSuYEcVFpNTwTKrg7A3WjdPPZJZW6XZFg6OA660GWLExXbe",
    pages: 512,
    rating: 4.8,
    description: "Un giallo filosofico ambientato in un monastero medievale dove una serie di misteriosi omicidi sfida l'ingegno di Guglielmo da Baskerville.",
    isRead: true
  },
  {
    id: '3',
    title: "Seta",
    author: "Alessandro Baricco",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHGip7VAQLE38nhdtieCluwFjB_yBUHT5TjhF7GrL4W9VRqffeTEr6FwBzS4y7N-N2lcIfLQlG-QVl1BdNvJl6wbL_A30KspG8obC7XhhWLPzZ3JkNi9ywbCzjs321Q626SfSRXY5lj2bRmH9MOrHKZFsoyCQNDDOxzC046MRT7IEJk2X7VCOlTmL-wNscrf9WBHwZwP_DEkdcyVoRXMIeONoeVDLnZ_zF4tnJUDwvCZ2-TW1ZF3Zt4nI3mUnIjfbLEpwHpJtCZM9N",
    pages: 108,
    rating: 4.5,
    description: "Un viaggio poetico e malinconico tra la Francia e il Giappone alla ricerca del segreto della seta.",
    isRead: false
  },
  {
    id: '4',
    title: "Io non ho paura",
    author: "Niccolò Ammaniti",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAM4Hf0yDQHvQ9dakklJoNPDRaK1xADlmPQoMa5Joz3A_pIUrhHmdV1AJFBkhbpM7qtFXZ73dpGx9UtecHW7Ek7Ll_BIFWDT886FRstiWXrvLocyW7MJVpV6CoFl3Fro9wI75O5THdyeEesceWm3Q73a8aRRyblxdZMvduArCM4L__13X_0V31_r7vh_PJiHtUmmJs6Oz1Ke6XUXbJoT95iolvCE44oSIUzMAzAY56-kTNTYeuETOUMfG20p4Nk9GbGopbFC4K67WhH",
    pages: 220,
    rating: 4.6,
    description: "La scoperta di un segreto terribile da parte di un bambino durante una torrida estate italiana.",
    isRead: false
  },
  {
    id: 'p-1',
    title: "Il Piccolo Principe",
    author: "Antoine de Saint-Exupéry",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDbukQ3zjYG3Xn6zuWMs-HJ5q1UzxhtQGRU2opcW7N9FFCwl61LHCT99m3ULlbZd82NdoWhJP4Fa7mUFJGBNcbe9e-rwx60IyJhIZKHE5-H8ahcNNSjQlgXmT25kEXlRDVTH7XDEDibzylTeNbXGkF-OH4yI16V6CXOKULd-AWl2CaUrbrv9hYh6EYKPmHUSrIP-HEs3ziEnezQA6Z7_tLA5boyl5JxpEfJwUED4NOM1CksSHPmS56GEGMBtnCB6twSOLXG88M5OvWe",
    pages: 96,
    rating: 4.9,
    description: "Un classico senza tempo che racconta la storia di un giovane principe che visita vari pianeti nello spazio, inclusa la Terra, e affronta temi di solitudine, amicizia, amore e perdita.",
    isRead: false
  }
];

export const QUIZ_ATMOSPHERES: QuizOption[] = [
  { id: '1', title: 'Mistero & Tensione', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgWKyB37t_EvwkgwzInBE-KebFnS0KtZIzXBqA2hfUEPo8NPSzfJHRDsLMjM8UV9-ttB46uyVmcDRs1U3Hm1wM4DK-Ikj8a6LQUz5LrfJxDbWo5jdDXB3clALKpYAKxKRILDKQqUCVR5Y_f7Yw5d3Qx13ipNuD5zSTbTsKltvLcltGvZalbWB6nAGW7vXX7dDj7h5bYqi7vQcFZLzPwT-WJV7TkcBFBuQABUVVb2KXZ8dvic-AChxeHy3LPANnbfZPYPexPdkE5Lkw', colorBg: '#E8F1F2' },
  { id: '2', title: 'Fuga Rilassante', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxsQ-yxWRyADzmbbl9Bwe8Q2gBKirL4s3JxH22h_IqDD7jACmNorEfzelfoUfu_LpZ6WEeCHLv_R4vc-pFjThB6ndFgJd1nahu5D7Q7KhboDURM42N3KTVQQg_Cuv6fU7Rb4SxIXeXESGH9_c0r7UyvkxbkGsv-HNvRqZN825zkOVv27TpleNJSU3cvKwf0HpvzUiJpLNwZZtUTJjbyTNfhQgkaUjGid5CbpRYpdd2RYCklPvQRMa9V4X5HXdC0OdrginIoIF4mh-V', colorBg: '#FBECCF' },
  { id: '3', title: 'Mondi Fantastici', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdXFAa0rhFazn0G2hm5x5twRY-DfDImKEWSvoUVz68uCgT0rBhM6DNIq9jRel9YC-tQhKnDLqJTR78Mcbbfg_Q5VY3yVW7d6eg0WzewOJHG5RT-4orEMVJaX7bTUuNI12ZiiAZ_IDLryqGaaP9uzr7t1awI37pTatmB9JssZzvYsqIadcmGtLxqHOiz3PsQgQyPbY9HafrUHuHE9FC_9euMFsjlyw_2_8ae-iHMUTttTNNkjjnXlPEA7uV8CfvXPWmXytIhiMAdfBX', colorBg: '#E2E0EB' },
  { id: '4', title: 'Storie di Vita Reale', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzW0z8VPwbJjepJH1kWrS_EdHj_pCg_dqtkaSfB38kN5TUk-Kdi3HeLhbneZZIhbWyNi24FNJUxIvfZSEQcuinxhaJOWuTPujTGMVNaprjQSe9IxhD5iko0cWJ7qQem0EM5AnamJnKmoyHvCOSzyaSKXmP_ww2lq2Ird47BZsH_kSubgRaz67rGVycERqB6XZtcmrAgn8QDKdGmnSYMTGrVhiPKgsddOVWU3DiajTjFqPDV4jjA7qaYQXiCBEXbbBDQfF1EM-9-MPi', colorBg: '#F4EBE8' }
];
