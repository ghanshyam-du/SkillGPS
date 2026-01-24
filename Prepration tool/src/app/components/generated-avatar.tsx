import { createAvatar } from "@dicebear/core";
import { botttsNeutral, initials } from "@dicebear/collection";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { cn } from "@/lib/utils";

interface GeneratedAvatarProps {
  seed: string;
  className?: string;
  variant: "botttsNeutral" | "initials";
}

export const GeneratedAvatar = ({
  seed,
  className,
  variant,
}: GeneratedAvatarProps) => {
  const avatar =
    variant === "botttsNeutral"
      ? createAvatar(botttsNeutral, {
          seed,
        })
      : createAvatar(initials, {
          seed,
          fontWeight: 600,
          fontSize: 42,
        });

  return (
    <div className={cn("inline-block", className)}>
      <Avatar>
        <AvatarImage src={avatar.toDataUri()} alt="Avatar" />
        <AvatarFallback>{seed.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>
    </div>
  );
};


{/* <div className="size-10 rounded-full overflow-hidden border">
                <GeneratedAvatar
                  variant="botttsNeutral"
                  seed={data.name}
                  className="w-full h-full"
                />
              </div> */}


          //               <div className="flex items-center gap-x-2">
          //   <div className="size-6 rounded-full overflow-hidden border">
          //     <GeneratedAvatar
          //       variant="botttsNeutral"
          //       seed={agent.name}
          //       className="size-6"
          //     />
          //   </div>
          //   <span className="truncate max-w-[150px]">{agent.name}</span>
          // </div>