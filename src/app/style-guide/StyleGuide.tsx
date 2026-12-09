"use client"
import Button from "@/components/Button"
import Tag from "@/components/Tag"
import ServiceCard from "@/components/ServiceCard"
import BurgerMenu from "@/components/BurgerMenu"

export default function StyleGuide() {
  const tags = [
    "React",
    "Next.js",
    "TypeScript",
    "Git",
    "GitHub",
    "JavaScript",
    "HTML",
    "CSS",
    "Java",
    "Python",
  ]

  return (
    <div className="mx-auto max-w-site p-8">
      <h1 className="text-section font-semibold tracking-display">
        Style guide lives here
      </h1>

      <section aria-labelledby="buttons-heading" className="mt-16">
        <h2 id="buttons-heading" className="text-2xl font-semibold">
          Buttons
        </h2>

        <div className="mt-6">
          <div className="mt-5 flex flex-col gap-4">
            <div>
              <p className="pb-1">Primary</p>
              <div className="flex gap-4">
                <Button size="large" variant="primary" label="default" />
                <Button
                  size="large"
                  variant="primary"
                  label="disabled"
                  disabled
                />
              </div>
            </div>

            <div>
              <p className="pb-1">Secondary</p>
              <div className="flex gap-4">
                <Button size="large" variant="secondary" label="default1" />
                <Button
                  size="large"
                  variant="secondary"
                  label="disabled1"
                  disabled
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="tags-heading" className="mt-16">
        <h2 id="tags-heading" className="text-base font-semibold">
          Tags
        </h2>

        <div className="inline-flex flex-wrap gap-2 border border-solid border-black max-w-2xs">
          {tags.map((label) => (
            <Tag key={label} label={label} />
          ))}
        </div>
      </section>
      <section aria-labelledby="services-heading" className="mt-16">
        <h2 id="services-heading" className="text-2xl font-semibold">
          Services
        </h2>

        <div className="mt-10 md:w-150">
          <ServiceCard
            title="Web Development"
            body="Building modern and responsive websites."
          />
        </div>
      </section>

      <section aria-labelledby="burger-menu-heading" className="mt-16">
        <h2 id="burger-menu-heading" className="text-2xl font-semibold">
          Burger Menu
        </h2>

        <div className="mt-6 flex flex-col gap-2">
          <p>Burger Menu</p>
          <BurgerMenu />
        </div>
      </section>
    </div>
  )
}
