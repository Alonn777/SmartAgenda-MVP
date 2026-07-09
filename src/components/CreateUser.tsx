interface props {
  SetCreateUser: React.Dispatch<React.SetStateAction<boolean>>;
}


const CreateUser = ({SetCreateUser}:props) => {
  return (
      <div className="flex justify-center mt-10 ">
          <div className="flex flex-col justify-center bg-gray-100 border-1 border-gray-400  w-[500px] rounded-lg p-8">
            <h1 className="text-2xl text-center mb-2 text-green-500 font-medium">
              Crie o seu usuário agora!
            </h1>
            <p className="text-center text-sm">
              Se registre agora para começar a gerenciar o seu negócio de forma simples
            </p>
            <form className="mt-5  flex items-center flex-col gap-4 ">
              <div className="flex flex-col gap-1  w-[100%]">
                <label htmlFor="Email" className="text-[15px]">
                  Email:
                </label>
                <input
                  type="email"
                  placeholder="Digite o seu email!"
                  className="bg-white border-1 border-gray-400 rounded-lg px-[0.9rem] py-[0.5rem] focus:outline-none text-[14px]"
                />
              </div>
              <div className="flex flex-col gap-1 w-[100%]">
                <label htmlFor="password" className="text-[15px]">
                  Senha:
                </label>
                <input
                  type="password"
                  placeholder="Digite a sua senha!"
                  className="bg-white border-1 border-gray-400 rounded-lg px-[0.9rem] py-[0.5rem] focus:outline-none text-[14px]"
                />
              </div>

               <div className="flex flex-col gap-1 w-[100%]">
                <label htmlFor="password" className="text-[15px]">
                  Confirmação de senha:
                </label>
                <input
                  type="password"
                  placeholder="Confirme a sua senha"
                  className="bg-white border-1 border-gray-400 rounded-lg px-[0.9rem] py-[0.5rem] focus:outline-none text-[14px]"
                />
              </div>
              <button
                type="submit"
                className="bg-green-400 text-white font-bold w-[80%] rounded-lg p-[0.4rem] cursor-pointer  transition-all duration-500  hover:bg-green-500"
              >
                Criar
              </button>
            </form>
            ~
            <div className="flex flex-col gap-2 items-center p-2">
              <p className="text-center text-sm">
                Já possui uma conta ?, logue nela agora
              </p>
              <button className=" bg-blue-400 w-[50%] rounded-[10px] px-[1rem] py-[0.2rem] cursor-pointer transition-all duration-500 hover:bg-blue-500" onClick={()=> SetCreateUser(false) }>
                Realizar login
              </button>
            </div>
          </div>
        </div>
    
  );
};

export default CreateUser;
