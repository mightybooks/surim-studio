import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const contestTitle = "제4회 문수림배 문예경연대회";
const contactEmail = "surimstudio@gmail.com";

const reviewParagraphs = [
  "공들여 쓴 타인의 작품을 읽는다는 건 분명 즐거운 일이다. 나의 불행은 그 분명한 행위가 주는 기쁨에 좀처럼 닿기 어려웠다는 거다. 심사 기간 동안 그 즐거운 행위 자체를 노동으로 삼아야 했었고, ‘공들여 쓰지 않은’ 다수의 작품들도 읽어야 했다.",
  "공모 기간 중 가장 많이 받은 연락은 AI 사용에 관한 문의였다. 어느 정도 선까지 용인해 줄 것이냐는 문의가 태반이었고, 실제로 받은 원고에서도 AI로 썼다를 확신할 만한 원고가 다수 있었다.",
  "난 그런 질문과 태도로 글을 쓴 모두에게 물어보고 싶었다.",
  "“그럼, 나도 AI로 수상자 결정해도 될까요? 제가 어느 시점에 AI에게 판단을 맡기면 될까요? 기본 골격을 갖추지 못한 작품만 구분하는 데 쓸까요? 아님, 최종 경쟁작 중에서 고르라 할 때 쓸까요? 이거 참, 저도 매우 난감한데, 수상작은 제가 고르더라도 이번 시상에 관한 글은 AI에게 맡기면 어떨까요?”",
  "작은 대회라도 입상했다는 증거가 중요하고, 소액이지만 상금이란 곧 돈이다.",
  "다들 어떤 식으로든 진심인 건 알겠지만, 적어도 글을 쓰겠다는 사람이 자신이 가지고 있는 물음이 타인에게 어떤 감정을 유발할 수 있을지에 관해서는 생각해 보는 것이 좋지 않았을까, 공모 기간부터 심사 기간이 끝날 때까지 내 마음은 줄곧 침울했고, 이따금씩 주체 못 할 화가 끓어오르기도 했다.",
  "아마도, 아니, 솔직히, 그건 어린 시절 공모전을 위해 나를 갈아 넣었던 시절이 떠올라서였다. 여기에서 비롯되는 양가적인 감정에 대해 전부 다 쓸 수는 없지만, 한 가지는 분명하다.",
  "“그 시절보다 요즘 시절이 훨씬 힘들지 않나요? 그런데 왜 고민은 덜 하려는 겁니까?”",
  "여기서 말하는 고민은 인간의 생을 문장으로 압축하고 표현하는 것에만 국한되지 않는다. 공모전이란 것 자체에 대해서도 고민해 봐야 하고, 어떤 글이 공모전에 적합한가에 대해서도 고민을 해 봐야 한다는 소리다. 그건 적어도 ‘표현 형태를 자유롭게 하여도 좋다’와 ‘응모하는 장르의 기본적 요소와 매력을 무시하여도 좋다’가 동의어는 아니라는 소리다.",
  "극단적인 예를 하나 들자면, 실제로 이번 단편소설 분야 출품작 중에는 유독 대화로 전체가 전개되는 작품들이 있었다. 어떤 암시나 행간 없이, 오로지 사건을 전개하기 위한 수단 그 자체로 대화가 소비가 되는 형태였다. 이는 분명 당장 분량을 채우며 가독성을 높일 수 있는 방법이지만, 동시에 소설만이 줄 수 있는 입체감을 없애는 방법이기도 하다.",
  "그런 형식을 자신만의 스타일로 확고히 하려 한다면, 이런 공모전보다는 웹소설 플랫폼에서 도전하는 게 훨씬 유리하다는 거다.",
  "마찬가지로 시각적 전개 자체에만 치중하는 작품들도 여럿 있었는데, 이런 작품들은 단편소설 분야에 응모할 게 아니라, 시각적인 영상 문법을 더 익혀서 그 분야로 도전하는 것이 더 유리할 것이다.",
  "그렇다면, 공모전 소설에 과연 대화문이 어느 정도 비율이 적당한 것이냐 같은 물음이 뒤따를 수도 있겠는데, 그건 비율의 적당함이 문제가 아니다. 대화 안에 무엇을, 어떻게, 왜 담고 있느냐가 중요하단 것이고, 앞서의 사례들은 그런 부분들이 조금도 두드러지지 않았다는 거다.",
  "이는 시 분야도 마찬가지다. 단순히 사랑의 애절함을 노래하는 것과 그 애절한 사랑의 형태가 세상의 무수하고 다양한 관계에도 고루 읽히고, 고민하게 할 수 있는 무엇은 다른 법이다.",
  "직설적으로 바로 읽히는 것과 곱씹으며 읽힐 수 있는 글의 무게는 같을 수 없지 않겠는가? 타인보다 내가 먼저 울고, 웃어서는 좋은 작품이 완성될 수 없다.",
  "다행히 수필의 경우에는 응모작들이 대부분 어느 정도 일정 수준을 이루고 있었다. 이는 아무래도 2000년대부터 블로그 등의 디지털 매체를 통해 생활 속 글쓰기가 이제 우리 생활에 깊숙이 자리 잡은 덕이라 본다.",
  "아쉬울 게 있다면, 구성 기법이 여전히 평면적인 작품들이 많았다는 거다. 수필도 소설처럼 보다 자유롭게 기교를 살려서 쓸 수 있는 장르라는 걸 잊지 않았으면 좋겠다.",
  "이런저런 쓴소리를 많이 했지만, 결론적으로 이번 대회에서 각 분야 우수작 3명이 선정되었고, 이 작품들을 게재할 기회를 얻을 수 있음에 감사하게 생각한다.",
  "주최하는 입장에서 한 가지 아쉬운 점은 이번 대회에서 전체 장르를 관통하는 대상이 없다는 점인데, 이는 솔직히 타 장르까지 압도할 정도로 빼어난 작품이라고 하기엔 우수작들이 각각 조금씩은 아쉬운 점이 있어서다.",
  "덕분에 당장 대상의 부재로 상금이 남게 되었는데, 이는 내가 연말에 사회 기부에 쓰도록 하겠다.",
  "끝으로 단편소설 분야 경쟁 과정에 대해서만 몇 자 더 쓰고 마무리하겠다. 다른 장르는 몰라도 개인적으로 가장 애착이 가는 장르니 말이다.",
  "「등을 향해」가 우수작으로 선정되는 과정은 결코 쉽지 않았다. 경쟁작으로 「놀라운 일이 있었어」, 「두 번째 탭」, 「놀러와요, 작별을 말하며」, 「검은 소」가 있었고, 하나같이 색깔이 뚜렷했다.",
  "특히 「두 번째 탭」은 인간을 관찰하는 행위 자체가 소설의 뿌리라는 점에서 무척 매력적으로 다가왔던 작품이었다. 비슷한 작품으로 「최근 활동」도 있었으나, 그 작품의 경우에는 필요 이상으로 건조했다.",
  "「검은 소」는 문장 구사와 사색의 흔적 면에서 다른 작품들보다 압도적이었으나, 전개가 아쉬웠다. 예상 가능한 범위 내에서 결말에 쉽게 닿았다.",
  "「놀라운 일이 있었어」가 개인적으로는 가장 아쉬운 작품이다. 작가적 개성이 뛰어났던 만큼 기대가 컸으나, 2010년 전후부터 오늘까지 쏟아진 많은 작품들처럼 인간의 천박한 속성을 해부하듯이 펼쳐 보이는 것에는 성공했지만, 그로 인한 인식 확장까지 이어진 것이 아니라서 수상작으로는 부족했다.",
  "다만, 심사 과정에서 제일 처음으로 펼쳐 들었던 소설이었던 만큼, 「놀라운 일이 있었어」가 어떤 심사 기준의 잣대로 작용했던 건 사실이다. 그만큼 기교도 나쁘지 않았고, 자신의 색채를 끝까지 유지했던 것도 좋았다. 아쉬운 건 인간의 천박한 속성만을 야기하는 것으로는 부족하다는 거다.",
  "「놀러와요, 작별을 말하며」는 발상과 구성이 매우 좋았다. 아쉬운 점은 소설의 밀도는 아이디어만으로는 채울 수 없다는 점이다.",
  "시나 수필은 내가 평생 소설에 썼던 시간만큼 결코 몰입하지 못했던 장르이므로, 말을 아끼도록 하겠다. 다음 대회부터는 각 분야 심사위원을 따로 모셔 오는 방안을 고민해 볼 생각이다. 문제는 세태가 이러니 내가 과연 다음 공모전도 개최하는 게 옳은 것인가 하는 생각이 자꾸 든다는 거다.",
  "이는 주최하는 나와 응모해 주시는 분들의 열정과는 반대로 세상이 움직이고 있는 탓이다. AI가 우리 생활 안에 예고 없이 들어왔는데, 과연 공모전이란 것이 제대로 명맥을 유지할 수 있겠는가? 모든 권위가 AI로 이동하는 요즘이다.",
  "당장은 나부터 AI를 보조적으로 다루며, 진심으로 직접 쓰는 것 외에는 상상이 잘 되지 않는다."
];

const summaryItems = [
  { label: "접수기간", value: "2026.07.06 ~ 2026.10.31" },
  { label: "모집부문", value: "단편소설, 시, 수필" },
  { label: "응모대상", value: "일반인, 신인, 기성 작가 모두 가능" },
  { label: "발표", value: "2026년 12월 10일" },
  { label: "시상금", value: "우수작 각 10만 원 (대상 없음)" },
];

const categories = [
  {
    name: "단편소설",
    count: "1편",
    length: "200자 원고지 70매 내외",
  },
  {
    name: "시",
    count: "2편 이상",
    length: "자유",
  },
  {
    name: "수필",
    count: "2편 이상",
    length: "각 200자 원고지 20매 내외",
  },
];

const awards = [
  {
    title: "대상",
    count: "1명",
    prize: "20만 원",
    note: "전체 부문 통합 선정",
  },
  {
    title: "단편소설 부문 우수작",
    count: "1명",
    prize: "10만 원",
    note: "단편소설 부문 선정",
  },
  {
    title: "시 부문 우수작",
    count: "1명",
    prize: "10만 원",
    note: "시 부문 선정",
  },
  {
    title: "수필 부문 우수작",
    count: "1명",
    prize: "10만 원",
    note: "수필 부문 선정",
  },
];

export const metadata: Metadata = {
  title: "제4회 문수림배 문예경연대회 - 수림 스튜디오",
  description:
    "수림 스튜디오와 마이티북스가 주최하는 제4회 문수림배 문예경연대회. 단편소설, 시, 수필 부문 심사 결과 및 심사평. 2026년 12월 10일 발표.",
  openGraph: {
    title: "제4회 문수림배 문예경연대회 - 수림 스튜디오",
    description:
      "수림 스튜디오와 마이티북스가 함께 여는 제4회 문수림배 문예경연대회 심사 결과 및 심사평.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function Contest2027Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <section className="space-y-12">
        <header className="space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-medium text-emerald-700">
              수림 스튜디오 / 마이티북스
            </p>
            <h1 className="text-3xl font-semibold leading-tight text-emerald-950 sm:text-4xl">
              {contestTitle}
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-zinc-700">
              수림 스튜디오와 마이티북스가 함께 여는 네 번째 문예경연대회입니다.
              단편소설, 시, 수필을 대상으로 하며, 창작자의 이름보다 작품 자체를
              먼저 읽는 공모전을 지향합니다.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
            <p className="text-sm font-medium text-emerald-800">접수 종료 · 심사 결과 발표</p>
            <p className="mt-2 text-2xl font-semibold text-emerald-950">
              2026.07.06 ~ 2026.10.31
            </p>
            <p className="mt-4 leading-7 text-zinc-700">
              제4회 문수림배 문예경연대회 심사 결과를 발표합니다.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="#results"
                className="inline-flex items-center justify-center rounded-xl bg-emerald-900 px-6 py-3 font-medium text-white transition hover:bg-emerald-800"
              >
                심사 결과 보기
              </Link>
              <Link
                href="/contest/2026/Results"
                className="inline-flex items-center justify-center rounded-xl border border-emerald-200 bg-white px-6 py-3 font-medium text-emerald-900 transition hover:bg-emerald-50"
              >
                지난 대회 결과 보기
              </Link>
            </div>
          </div>
        </header>

        <section id="results" aria-labelledby="results-title" className="scroll-mt-6 space-y-5 rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
          <div>
            <p className="text-sm font-medium text-emerald-700">2026년 12월 10일 발표</p>
            <h2 id="results-title" className="mt-2 text-2xl font-semibold text-emerald-950 sm:text-3xl">심사 결과</h2>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-white p-5">
            <h3 className="font-semibold text-emerald-950">대상</h3>
            <p className="mt-2 text-zinc-700">해당작 없음</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { category: "단편소설 부문 우수작", name: "필립", work: "「등을 향해」" },
              { category: "시 부문 우수작", name: "신소윤", work: "「구강보육」 외 1편" },
              { category: "수필 부문 우수작", name: "유영준", work: "「고맙심더」 외 1편" },
            ].map((winner) => (
              <article key={winner.category} className="rounded-xl border border-emerald-200 bg-white p-5">
                <h3 className="text-sm font-medium text-emerald-800">{winner.category}</h3>
                <p className="mt-3 text-xl font-semibold text-zinc-950">{winner.name}</p>
                <p className="mt-2 leading-7 text-zinc-700">{winner.work}</p>
                <p className="mt-3 text-sm text-zinc-600">상금 10만 원</p>
              </article>
            ))}
          </div>
          <p className="leading-8 text-zinc-700">상금과 상장은 2026년 12월 23~24일 중 수상자들에게 전달할 예정입니다.</p>
          <a href="#review" className="inline-flex items-center justify-center rounded-xl bg-emerald-900 px-5 py-3 font-medium text-white transition hover:bg-emerald-800">심사평 읽기</a>
        </section>

        <section id="review" aria-labelledby="review-title" className="scroll-mt-6 space-y-6 rounded-3xl border border-stone-200 bg-white p-6 sm:p-10">
          <h2 id="review-title" className="text-2xl font-semibold text-zinc-950 sm:text-3xl">심사평</h2>
          <div className="space-y-5 break-keep text-base leading-8 text-zinc-800">
            {reviewParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <p className="text-right text-sm font-medium text-zinc-600">문수림</p>
        </section>

        <section
          aria-labelledby="contest-poster-title"
          className="space-y-4 rounded-3xl border border-emerald-200 bg-stone-50 p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-emerald-700">
                공식 포스터
              </p>
              <h2
                id="contest-poster-title"
                className="mt-2 text-2xl font-semibold text-emerald-950"
              >
                제4회 문수림배 문예경연대회 안내 포스터
              </h2>
            </div>
            <a
              href="/projects/gongmo.png"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-emerald-200 bg-white px-5 py-2.5 text-sm font-medium text-emerald-900 transition hover:bg-emerald-50"
            >
              크게 보기
            </a>
          </div>

          <figure className="mx-auto max-w-2xl rounded-2xl border border-stone-200 bg-white p-3">
            <Image
              src="/projects/gongmo.png"
              alt="제4회 문수림배 문예경연대회 공식 포스터"
              width={1080}
              height={1350}
              className="h-auto w-full rounded-xl"
              sizes="(min-width: 768px) 672px, 100vw"
            />
          </figure>
        </section>


        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {summaryItems.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                {item.label}
              </p>
              <p className="mt-3 text-sm font-medium leading-6 text-slate-900">
                {item.value}
              </p>
            </div>
          ))}
        </section>

        <section className="space-y-5">
          <div>
            <h2 className="text-2xl font-semibold text-zinc-950">모집 부문 (기존 공고)</h2>
            <p className="mt-3 leading-8 text-zinc-700">
              단편소설, 시, 수필 세 부문에서 작품을 받습니다. 등단 여부나
              출간 여부와 관계없이 응모할 수 있습니다.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {categories.map((category) => (
              <article
                key={category.name}
                className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-6"
              >
                <h3 className="text-xl font-semibold text-indigo-950">
                  {category.name}
                </h3>
                <dl className="mt-5 space-y-3 text-sm leading-6 text-zinc-700">
                  <div>
                    <dt className="font-medium text-zinc-950">응모 편수</dt>
                    <dd>{category.count}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-zinc-950">분량</dt>
                    <dd>{category.length}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <p className="leading-8 text-zinc-700">
            시와 수필은 복수 작품을 통해 응모자의 작품 세계와 문장 감각을 함께
            살피기 위해 2편 이상 제출을 기준으로 합니다.
          </p>
        </section>

        <section className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-6">
          <h2 className="text-2xl font-semibold text-zinc-950">
            응모 자격 및 접수 방식
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div className="space-y-3 leading-8 text-zinc-700">
              <p>
                일반인, 신인, 기성 작가 모두 응모할 수 있으며, 등단 여부와
                출간 여부에 따른 제한은 없습니다.
              </p>
              <p>
                접수 과정에서 실명은 필수가 아닙니다. 필명 또는 SNS 닉네임으로
                접수할 수 있습니다.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 leading-8 text-zinc-700">
              <p>
                접수는 사이트 내 접수폼을 통한 온라인 접수로 진행됩니다. 로그인한
                사용자만 투고할 수 있으며, 로그인 과정에서 인증된 실제 사용
                이메일을 기준으로 접수자를 확인합니다.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-semibold text-zinc-950">시상 계획 (기존 공고)</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {awards.map((award) => (
              <article
                key={award.title}
                className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-emerald-950">
                      {award.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-600">{award.note}</p>
                  </div>
                  <p className="shrink-0 rounded-full bg-white px-3 py-1 text-sm font-medium text-emerald-900">
                    {award.count}
                  </p>
                </div>
                <p className="mt-5 text-2xl font-semibold text-emerald-950">
                  {award.prize}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-4 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-6">
          <h2 className="text-2xl font-semibold text-zinc-950">저작권 안내</h2>
          <p className="leading-8 text-zinc-700">
            응모작과 수상작의 저작권은 창작자에게 있습니다. 수림 스튜디오와
            마이티북스는 수상작의 저작권을 가져가지 않습니다. 수상 이후에도
            창작자는 자신의 작품을 자유롭게 수정하거나, 다른 매체에 싣거나,
            출간하거나, 판매하거나, 다시 활용할 수 있습니다. 다만 수상작은
            공모전 결과 발표와 소개를 위해 수림지에 게재될 수 있습니다. 이
            게재는 비독점적 사용이며, 창작자의 권리를 제한하지 않습니다.
          </p>
        </section>

        <section className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-2xl font-semibold text-zinc-950">유의사항</h2>
          <ul className="list-disc space-y-3 pl-5 leading-8 text-zinc-700">
            <li>
              본인이 창작한 작품만 응모할 수 있습니다. 미발표작과 발표작의
              응모 가능 범위는 세부 접수 안내에서 추가로 공지할 예정입니다.
            </li>
            <li>
              표절, 무단 도용, 타인의 권리 침해가 확인된 작품은 심사 및 수상에서
              제외됩니다.
            </li>
            <li>
              수상 이후라도 권리 침해 사실이 확인되면 수상이 취소될 수 있습니다.
            </li>
            <li>
              시와 수필은 여러 편의 작품을 통해 응모자의 평균적인 작품 감각을
              함께 살피기 위한 기준입니다. 단일 작품의 강한 인상뿐 아니라,
              작품 간의 결, 문장 운용, 시선의 지속성도 심사 과정에서 참고될 수
              있습니다.
            </li>
          </ul>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-6">
            <h2 className="text-2xl font-semibold text-zinc-950">문의</h2>
            <p className="mt-4 leading-8 text-zinc-700">
              공모전 관련 문의는 이메일로 보내주세요.
            </p>
            <a
              href={`mailto:${contactEmail}`}
              className="mt-4 inline-flex text-base font-medium text-emerald-800 transition hover:text-emerald-950"
            >
              {contactEmail}
            </a>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-6">
            <h2 className="text-2xl font-semibold text-zinc-950">
              지난 대회
            </h2>
            <p className="mt-4 leading-8 text-zinc-700">
              제3회 문수림배 문예경연대회 결과와 수상작 수록 안내를 확인할 수
              있습니다.
            </p>
            <Link
              href="/contest/2026/Results"
              className="mt-4 inline-flex items-center justify-center rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-800"
            >
              제3회 문수림배 문예경연대회 결과 보기
            </Link>
          </div>
        </section>

        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
          <h2 className="text-2xl font-semibold text-emerald-950">
            심사 결과 확인
          </h2>
          <p className="mx-auto mt-3 max-w-2xl leading-8 text-zinc-700">
            제4회 문수림배 문예경연대회의 심사 결과와 심사평을 확인해 주세요.
          </p>
          <Link
            href="/contest/2027/apply"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-emerald-900 px-6 py-3 font-medium text-white transition hover:bg-emerald-800"
          >
                심사 결과 보기
              </Link>
        </section>
      </section>
    </main>
  );
}
