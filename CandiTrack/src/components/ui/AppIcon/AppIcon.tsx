import type { ComponentProps } from "react";
import styled from "styled-components";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { iconMap, type AppIconName } from "./IconMap";


const StyledIcon = styled(FontAwesomeIcon)`
  display: inline-block;
  flex-shrink: 0;

  width: 1em;
  height: 1em;

  color: inherit;
  vertical-align: middle;
`;


interface AppIconProps
    extends Omit<ComponentProps<typeof FontAwesomeIcon>, "icon"> {
    name: AppIconName;
}


export function AppIcon({ name, ...props }: AppIconProps) {
    return (
        <StyledIcon
            icon={iconMap[name]}
            aria-hidden="true"
            {...props}
        />
    );
}