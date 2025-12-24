import profileImg from "../assets/Ellipse 114.png";

export default function Account() {
  return (
    <>
      <h2 className="text-xl font-bold mb-4">
        Account Settings
      </h2>

      <div className="flex items-center gap-4 mb-4">
        <div className="w-14 h-14 rounded-full bg-gray-300 overflow-hidden">
          <img
            src={profileImg}
            alt="profile"
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <p className="font-medium">Marry Doe</p>
          <p className="text-sm text-gray-500">
            marrydoe@gmail.com
          </p>
        </div>
      </div>

      <p className="text-gray-600 text-sm leading-relaxed">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
        Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
        Dolore Magna Aliquyam Erat, Sed Diam
      </p>

      <div className="h-20" />
    </>
  );
}
