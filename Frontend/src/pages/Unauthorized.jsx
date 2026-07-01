import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaExclamationTriangle } from "react-icons/fa";
import BrandMark from "../Components/ui/BrandMark";
import Button from "../Components/ui/Button";
import Card from "../Components/ui/Card";

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-gray-950 flex items-center justify-center px-4 py-10">
      <motion.div
        className="w-full max-w-[400px]"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div className="mb-8 text-center">
          <div className="mb-6 flex justify-center">
            <BrandMark />
          </div>
        </div>

        <Card className="text-center !p-8">
          <div className="mx-auto w-12 h-12 rounded-[11px] bg-red-50 dark:bg-red-950/40 border border-red-100 dark:border-red-900 flex items-center justify-center mb-5">
            <FaExclamationTriangle className="text-red-500 text-lg" />
          </div>

          <h1 className="text-xl font-semibold text-heading tracking-tight">
            Unauthorized access
          </h1>
          <p className="text-sm text-muted mt-2 leading-relaxed">
            You don&apos;t have permission to view this page. Please sign in with
            the correct account.
          </p>

          <div className="mt-6 space-y-3">
            <Button onClick={() => navigate("/login")}>Go to sign in</Button>
            <Button variant="secondary" onClick={() => navigate(-1)}>
              Go back
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default Unauthorized;
