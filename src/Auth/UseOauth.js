import { useGoogleLogin } from "@react-oauth/google";

const UseOAuth = useGoogleLogin({
    onSuccess: async codeResponse => {
        console.log("lolos");
    },
    onError: (err) => {
        console.log(err.error);
    }
})