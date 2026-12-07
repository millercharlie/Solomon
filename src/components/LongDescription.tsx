import styled from "@emotion/styled";
import type { Description } from "@libs/Types";
import * as Typography from "@libs/Typography";
import { capitalize } from "@libs/utils";

const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2;
`;
const Bullets = styled.div`
  width: 100%;
  padding-top: 10px;
`;

/**
 * Represent's a resource's long description. This can either be a plain string or an object with miscellaneous key/value pairs
 */
const LongDescription: React.FC<{ longDesc: Description | string }> = ({
  longDesc,
}) => {
  if (typeof longDesc === "string") {
    return <Typography.Description>{longDesc}</Typography.Description>;
  } else {
    console.log(Object.entries(longDesc));
    return Object.entries(longDesc).map(([section, text]) => (
      <Container>
        <Typography.Subtitle>{capitalize(section)}</Typography.Subtitle>
        {Array.isArray(text) ? (
          <Bullets>
            {text.map((item) => {
              let layer = 0;
              let truncated = item;
              while (truncated.substring(0, 1) === "`") {
                layer++;
                truncated = truncated.slice(2);
              }
              return (
                <Typography.Bullet
                  style={{ marginLeft: `calc(20px + 20px * ${layer})` }}
                >
                  <Typography.Paragraph
                    style={{ marginTop: "4px", marginBottom: "0px" }}
                  >
                    {item.replaceAll("`", "")}
                  </Typography.Paragraph>
                </Typography.Bullet>
              );
            })}
          </Bullets>
        ) : (
          <Typography.Paragraph>{text}</Typography.Paragraph>
        )}
      </Container>
    ));
  }
};
export default LongDescription;
