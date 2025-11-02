import { Heading, Text, Center, Image, Box } from "@gluestack-ui/themed";
import { Header } from "../components";
import { useLocalSearchParams } from "expo-router";

const NewsDetail = () => {
  const params = useLocalSearchParams();

  return (
    <>
      <Header title={"News"} withBack={true} />
      <Box flex={1} padding={"$4"} alignItems="center">
        
        <Image
          source={{ uri: params.image }}
          w="$full"
          h={200}
          alt="News Image"
          mb="$4"
          borderRadius={"$lg"}
        />

       
        <Text color="$gray500" mb="$2">
          {params.date}
        </Text>

        
        <Heading textAlign="center" mb="$2">
          {params.title}
        </Heading>

        <Box
          w="85%"          
          h={2}            
          bg="$red700"     
          mb="$4"          
          borderRadius="$full" 
        />

        <Text textAlign="justify" lineHeight="$lg">
          {params.content}
        </Text>
      </Box>
    </>
  );
};

export default NewsDetail;
