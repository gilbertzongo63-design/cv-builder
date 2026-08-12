export default function LetterTemplate({ letter, cv, theme }) {
  return (
    <div className="w-full h-full p-10 text-[13px] leading-relaxed" style={{ color: theme.text }}>
      <div className="flex justify-between mb-8">
        <div>
          <div className="font-bold" style={{ color: theme.primary }}>{cv.personalInfo.fullName}</div>
          <div className="text-[12px] opacity-80">{cv.personalInfo.email}</div>
          <div className="text-[12px] opacity-80">{cv.personalInfo.phone}</div>
          <div className="text-[12px] opacity-80">{cv.personalInfo.address}</div>
        </div>
        <div className="text-right text-[12px] opacity-80">
          <div>{letter.company}</div>
          <div>{letter.recipient}</div>
        </div>
      </div>

      <h2 className="font-semibold mb-4" style={{ color: theme.primary }}>{letter.subject}</h2>

      <div className="whitespace-pre-line">{letter.content}</div>
    </div>
  )
}
