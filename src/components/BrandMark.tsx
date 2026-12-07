import logo from "../assets/salingisi-logo.png"

type BrandMarkProps = {
  className?: string
  imageClassName?: string
}

export default function BrandMark({
  className = "",
  imageClassName = "",
}: BrandMarkProps) {
  return (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden rounded-xl bg-white ${className}`}
    >
      <img
        src={logo}
        alt=""
        aria-hidden="true"
        className={`block size-[72%] object-contain ${imageClassName}`}
      />
    </span>
  )
}
