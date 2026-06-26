import Image from "next/image";
import Link from "next/link";
import { Bus, TrainFront, Plane, Ship, Layers, Tag } from "lucide-react";

const transportIcons = {
  bus: Bus,
  train: TrainFront,
  flight: Plane,
  launch: Ship,
};

const TicketCart = ({ ticket }) => {
  const { _id, title, transportType, price, quantity, perks, image } = ticket;

  const TransportIcon = transportIcons[transportType?.toLowerCase()] ?? Bus;

  return (
    <div className="h-full flex flex-col rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 group">
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 bg-[#6ac045] text-white text-xs font-semibold px-3 py-1 rounded-full capitalize flex items-center gap-1 shadow-sm">
          <TransportIcon size={14} />
          {transportType}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3 flex flex-col flex-1">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 line-clamp-1">
          {title}
        </h3>

        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
          <span className="font-bold text-[#6ac045] dark:text-[#7ae053] text-base">
            ৳{price}{" "}
            <span className="font-normal text-gray-500 dark:text-gray-400 text-xs">
              / unit
            </span>
          </span>
          <span className="flex items-center gap-1">
            <Layers size={14} />
            Qty: {quantity}
          </span>
        </div>

        {/* Perks */}
        <div className="flex-1">
          {perks?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {perks.map((perk, idx) => (
                <span
                  key={idx}
                  className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs px-2 py-1 rounded-md flex items-center gap-1"
                >
                  <Tag size={12} className="text-gray-400 dark:text-gray-500" />
                  {perk}
                </span>
              ))}
            </div>
          )}
        </div>

        <Link
          href={`/tickets/${_id}`}
          className="block text-center bg-[#6ac045] hover:bg-[#5aa838] dark:bg-[#6ac045] dark:hover:bg-[#5aa838] text-white py-2 rounded-lg text-sm font-medium transition-colors"
        >
          See Details
        </Link>
      </div>
    </div>
  );
};

export default TicketCart;
