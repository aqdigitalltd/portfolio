interface ITag {
  label: string
}

const Tag = ({ label }: ITag) => {
  return (
    <p className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-4 py-1">
      {label}
    </p>
  )
}

export default Tag
