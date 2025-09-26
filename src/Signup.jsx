import bgphoto from "./assets/bgphoto.png";
import logos_facebook from "./assets/logos_facebook-icon.png";
import logos_google from "./assets/logos_google-icon.png";

export default function App() {
    return(
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            {/*Background Section*/}
            <div className="w-1/2 h-screen bgg-cover bg-center rounded-r-3xl"
            style={{backgroundImage: `url(${bgphoto})` }}> 
            </div>

            {/*Signup form*/}
            <div className="w-full md:w-1/2 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
                    Create an Account
                </h2>

                <form>
                    <fieldset>

                        <div>
                            <label className="text-[#B5D3]">First Name:</label>
                            <br/>
                            <input type="First Name" name="First Name" className="border-t-2 border-[#687459] p-2 w-full"/>
                        </div>
                    
                    <div>
                        <label className="text-[#B5D3]">Last Name:</label>
                        <br/>
                        <input type="Last Name" name="Last Name" className="border-t-2 border-[#687459] p-2 w-full"/>
                    </div>
                    
                    <div>
                        <label className="text-[#B5D3]">Enter your email:</label>
                        <br/>
                        <input type="Enter your email" name="Enter your email" className="border-t-2 border-[#687459] p-2 w-full"/>
                    </div>
                    
                    <div>
                        <label className="text-[#B5D3]">Enter password:</label>
                        <br/>
                        <input type="Enter password" name="Enter password" className="border-t-2 border-[#687459] p-2 w-full"/>
                    </div>

                    <div>
                        <label className="text-[#B5D3]">Confirm password:</label>
                        <br/>
                        <input type="Confirm password" name="Confirm password" className="border-t-2 border-[#687459] p-2 w-full"/>
                    </div>
                    {/*signup button*/}
                    <button type="submit" 
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                        Sign Up
                    </button>

                    {/*divider section*/}
                    <div className="flex justify-center my-3">
                        <p className="px-3 text-black text-sm">or</p>
                    </div>

                    {/*social buttons*/}
                    <div className="flex gap-4">
                    <button type="google"
                    className="flex-1 flex items-center justify-center gap-2 border border-[#2b4e4e] px-3 py-2 ronded-lg bg-black text-white hover:bg-blue-700 transistion">
                        <img scr={logos_google} alt="Google" className="w-4 h-4"/>
                        Google
                    </button>
                    <button type="facebook"
                    className="flex-1 flex item-center justify-center gap-2 border border-[#2b4e4e] px-3 py-2 rounded-lg bg-black text-white hover:bg-blue-700 transistion">
                        <img scr={logos_facebook} alt="Facebook" className="w-4 h-4"/>
                        facebook
                    </button>
                    </div>
                    
                    </fieldset>
                </form>

                <p className="text-sm text-gray-600 text-center mt-4">
                    Already have an account?{" "}
                    <a href="#"
                    className="text-blue-600 hover:underline">
                        Log in
                    </a>
                </p>
            </div>
            </div>
        </div>
    );
};
