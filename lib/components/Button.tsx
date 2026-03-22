"use client"

type Props = {
  onClick: () => void | null,
  variant?: "primary" | "secondary",
  children: React.ReactNode
}

export default function Button(props: Props) {

  const className = props.variant === "primary" || props.variant === undefined ?
    "bg-white text-black transition hover:bg-zinc-200 hover:scale-[101%]" :
    "bg-background transition hover:bg-zinc-900 hover:scale-[101%]";

  return <div onClick={props.onClick} className={`cursor-pointer border w-min py-4 px-8 ${className}`}>
    {props.children}
  </div>
}