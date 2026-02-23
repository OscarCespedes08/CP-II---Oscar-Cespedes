const ProductCard = ({
  name,
  description,
  image,
  followers,
  likes,
  verified
}) => {
  return (
    <div className="bg-[#e8eaeb] rounded-[28px] p-8 w-full max-w-[280px] shadow-sm">
      
      {/* Imagen de perfil */}
      <div className="mb-6">
        <img
          src={image}
          alt={name}
          className="w-full aspect-square object-cover rounded-[20px]"
        />
      </div>

      {/* Nombre con verificación */}
      <div className="flex items-center gap-2 mb-3">
        <h2 className="text-[19px] font-bold text-[#2d2d2d] tracking-tight">
          {name}
        </h2>

        {verified && (
          <div className="flex items-center justify-center w-[22px] h-[22px] bg-[#22c55e] rounded-full flex-shrink-0">
            <svg
              className="w-[13px] h-[13px] text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Descripción */}
      <p className="text-[#6b7280] text-[13.5px] leading-[1.5] mb-6">
        {description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        
        {/* Stats */}
        <div className="flex items-center gap-4">
          
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-[#9ca3af]" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
            </svg>
            <span className="font-semibold text-[14px] text-[#374151]">
              {followers}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-[#9ca3af]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
            <span className="font-semibold text-[14px] text-[#374151]">
              {likes}
            </span>
          </div>
        </div>

        <button className="bg-[#2d2d2d] text-white font-medium text-[13.5px] px-5 py-2 rounded-full hover:bg-[#3d3d3d] transition-colors duration-200">
          Follow +
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
