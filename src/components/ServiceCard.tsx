interface IServiceCard {
  title: string
  body: string
}

const ServiceCard = ({ title, body }: IServiceCard) => {
  return (
    <div className="flex w-full flex-col gap-2 border-l-4 border-secondary-400">
      <h3 className="text-xl font-semibold md:text-2xl">{title}</h3>
      <p className="text-base">{body}</p>
    </div>
  )
}

export default ServiceCard
