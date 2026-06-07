'use client'
import { useState } from "react"
import InputComponent from "../components/inputComponent"
import Link from "next/link"
type Props = {
  name: string,
  email: string,
  password: string
}
function RegisterView() {
  const [data, setData] = useState<Props>({
    name: '',
    email: '',
    password: ''
  })
  const [show, setShow] = useState(false)

  const handleChange = (field: keyof typeof data, value: string) => {
    setData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  return (
    <main className="w-screen h-screen flex items-center justify-center">
      <form className="w-lg  bg-gray-900 rounded-lg">
        <div className="flex items-center justify-center h-20 ">
          <h2 className="font-bold text-3xl">
            Register
          </h2>
        </div>
        <div className="h-72 flex flex-col justify-center gap-3">
          <InputComponent
            name="name"
            type='text'
            placeholder="Digite seu nome..."
            value={data.name}
            onChange={(value) => handleChange("name", value)}
          />
          <InputComponent
            name="email"
            type="email"
            placeholder="Digite seu email..."
            value={data.email}
            onChange={(value) => handleChange("email", value)}
          />
          <InputComponent
            name="password"
            type="password"
            placeholder="Digite sua senha..."
            value={data.password}
            onChange={(value) => handleChange("password", value)}
          />
        </div>
        <div className="h-24 w-full flex items-center justify-center">
          <button className="bg-sky-500 p-2 w-52 rounded-md font-bold hover:bg-sky-500/90 cursor-pointer">
            Criar Conta
          </button>
        </div>
        <div className="flex items-center px-5 gap-2 ">
          <hr className="w-full text-sky-200" />
          <span className="text-sky-200 font-light">X</span>
          <hr className="w-full text-sky-200" />
        </div>

        <Link href={'/login'}
          className="h-16 flex items-center justify-center"
          onMouseEnter={() => setShow(true)}
          onMouseLeave={() => setShow(false)}
        >
          <small
            className={`
      cursor-pointer
      flex items-center
      transition-colors
      duration-300
      ${show ? "text-sky-300" : "text-gray-400"}
    `}
          >
            Possui uma conta?

            <span
              className={`
        inline-block
        overflow-hidden
        whitespace-nowrap
        transition-all
        duration-500
        ease-[cubic-bezier(0.22,1,0.36,1)]
        text-sky-300
        font-semibold
        ${show
                  ? "max-w-52 opacity-100 translate-x-0 ml-1"
                  : "max-w-0 opacity-0 -translate-x-2 ml-0"}
      `}
            >
              Faça login!
            </span>
          </small>
        </Link>
      </form>
    </main>
  )
}

export default RegisterView