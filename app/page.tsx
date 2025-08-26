import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 px-4 py-8">
      <div className="max-w-2xl w-full text-center space-y-8">
        {/* 메인 이미지 */}
        <div className="flex justify-center">
          <Image 
            className="dark:invert w-auto h-auto max-w-full"
            src="/maintaining.png"
            alt=""
            width={400}
            height={400}
            priority
            style={{
              maxWidth: "100%",
              height: "auto",
            }}
          />
        </div>

        {/* 메인 텍스트 */}
        <div className="space-y-4">
          <h1 className="text-2xl md:text-2xl lg:text-3xl font-bold text-gray-800 dark:text-gray-100">
            Under Construction
          </h1>
        </div>
      </div>
    </main>
  );
}
