import { useEffect, useState } from "react";

const Login = () => {
  const [state, setState] = useState("sign up");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const onSubmitHandel = async (event) => {
    event.preventDefault();
  };

  useEffect(() => {
    onSubmitHandel();
  }, []);
  return (
    <form className="min-h-[80vh] flex items-center">
      <div className="flex flex-col gap-3 m-auto i-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg">
        <p className="capitalize text-2xl font-semibold">
          {state === "sign up" ? "create account" : "login"}
        </p>
        <p className="capitalize">
          please {state === "sign up" ? "sign up" : "log in"} to book
          appointement
        </p>
        {state === "sign up" && (
          <div className="w-full">
            <p className="capitalize">full name</p>
            <input
              className="border border-zinc-300 rounded w-full pt-2 mt-1"
              type="text"
              name="name"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
          </div>
        )}

        <div className="w-full">
          <p className="capitalize">email</p>
          <input
            className="border border-zinc-300 rounded w-full pt-2 mt-1"
            type="email"
            name="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
        </div>
        <div className="w-full">
          <p className="capitalize">password</p>
          <input
            className="border border-zinc-300 rounded w-full pt-2 mt-1"
            type="password"
            name="password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
        </div>
        <button className="capitalize w-full bg-primary text-white py-2 text-base hover:bg-purple-900 hover:rounded-lg  transition-all">
          {state === "sign up" ? "create account" : "login"}
        </button>
        {state === "sign up" ? (
          <p className="capitalize ">
            already have an account ?{" "}
            <span
              className="capitalize cursor-pointer text-primary underline ml-2"
              onClick={() => setState("login")}>
              login
            </span>
          </p>
        ) : (
          <p className=" capitalize ">
            create a new account
            <span
              className="capitalize cursor-pointer text-primary underline ml-2"
              onClick={() => setState("sign up")}>
              click here
            </span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;
