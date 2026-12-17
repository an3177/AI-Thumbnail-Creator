import os
from dotenv import load_dotenv
from openai import AsyncOpenAI
import base64
import httpx

load_dotenv()

client = os.getenv("POLLINATIONS_API_KEY")

async def generate_thumbnail(prompt: str, style_prompt:str, headshot_url:str) -> bytes:
    """Use the Response API with flux.1 kontext api as a built-in image_generation tool.
        Pass the headshot URL as an input_image.
        Returns raw PNG bytes."""

    full_prompt = (
        f"{style_prompt}\n\n"
        f"User request: {prompt}\n\n"
        "IMPORTANT: The generated thumbnail MUST prominently feature the person "
        "shown in the provided reference headshot photo. Keep their likeness accurate"
    )

    timeout = httpx.Timeout(180.0, connect=20.0)
    async with httpx.AsyncClient(timeout=timeout) as http:
        response = await http.post(
            "https://gen.pollinations.ai/v1/images/edits",
            headers={
                "Content-Type": "application/json",
                "Authorization": f"Bearer {client}"
            },
            json={
                "model": "black-forest-labs/flux.1-kontext-pro",
                "prompt": full_prompt,
                "image": headshot_url,
                "size": "1536x1024",
                "response_format": "b64_json"
            }
        )

        response.raise_for_status()
        result = response.json()
        if not result.get("data"):
            raise RuntimeError("No image generation result found in Pollinations response")

        image_base64 = result["data"][0].get("b64_json")
        if not image_base64:
            raise RuntimeError("Pollinations did no return image data")

        return base64.b64decode(image_base64)
        

'''
async def generate_thumbnail(prompt: str, style_prompt:str, headshot_url:str) -> bytes:
    """Use the Response API with gpt-image-2 as a built-in image_generation tool.
        Pass the headshot URL as an input_image.
        Returns raw PNG bytes.
    """

    full_prompt = (
        f"{style_prompt}\n\n"
        f"User request: {prompt}\n\n"
        "IMPORTANT: The generated thumbnail MUST prominently feature the person "
        "shown in the provided reference headshot photo. Keep their likeness accurate"
    )

    response = await client.responses.create(
        model="black-forest-labs/flux.1-schnell",
        input=[{
            "role": "user",
            "content": [
                {"type": "input_image", "url": headshot_url},
                {"type": "text", "text": full_prompt}
            ]
            }
        ],
        tools=[
            {
                "type": "image_generation",
                "model": "gpt-img-2",
                "size": "1536x1024",
                "quality": "high",
                "output_format": "png"
            },

            ]
        )

    for item in response.output:
        if item.type == "image_generation_call" and item.result:
            return base64.b64decode(item.result)
    raise RuntimeError("No image generation result found in the response")

    '''