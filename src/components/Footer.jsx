export default function Footer() {
  return (
    <footer className="bg-matrixBg border-t border-matrixGreen text-center py-4 font-code text-xs sm:text-sm text-matrixDim shadow-crt">
      <p>© {new Date().getFullYear()} TASKFLOW LITE SYSTEM V2.0</p>
      <p className="text-[10px] mt-1 text-matrixGreen opacity-70">
        {"<crafted_by Mauro Nunes />"}
      </p>
    </footer>
  )
}
