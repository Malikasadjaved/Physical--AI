import asyncio
import httpx
import json

# Assuming FastAPI is running at http://localhost:8000
BASE_URL = "http://localhost:8000"

async def simulate_end_to_end_flow(audio_file_path: str, text_command: str):
    print(f"--- Simulating End-to-End Flow for command: '{text_command}' ---")

    # 1. Simulate Audio Transcription (Voice-to-Action)
    print("1. Sending audio for transcription...")
    try:
        # In a real scenario, you'd read the audio file and send it.
        # For this simulation, we'll just mock the transcription response.
        # client.post(f"{BASE_URL}/voice-command/transcribe-audio", files={'audio_file': ('mock_audio.wav', b'fake_audio_data', 'audio/wav')})
        transcription_response = {"text": text_command} # Directly use text_command for simulation
        print(f"   Transcription received: {transcription_response['text']}")
    except httpx.HTTPStatusError as e:
        print(f"   Transcription failed: {e.response.status_code} - {e.response.text}")
        return

    transcribed_text = transcription_response['text']

    # 2. Simulate Cognitive Planning (LLM to Robot Actions)
    print("2. Sending text command for cognitive planning...")
    try:
        async with httpx.AsyncClient() as client:
            planning_response = await client.post(
                f"{BASE_URL}/cognitive-planning/plan-robot-actions",
                json={"text_command": transcribed_text}
            )
            planning_response.raise_for_status()
            planned_actions = planning_response.json()["planned_actions"]
            print(f"   Planned actions received: {len(planned_actions)} actions")
            for action in planned_actions:
                print(f"     - {action['description']} (Type: {action['action_type']})")
    except httpx.HTTPStatusError as e:
        print(f"   Cognitive planning failed: {e.response.status_code} - {e.response.text}")
        return

    # 3. Simulate ROS 2 Control (Execute Robot Plan)
    print("3. Sending planned actions for ROS 2 control...")
    try:
        async with httpx.AsyncClient() as client:
            ros_control_response = await client.post(
                f"{BASE_URL}/ros-control/execute-robot-plan",
                json=planned_actions
            )
            ros_control_response.raise_for_status()
            control_status = ros_control_response.json()
            print(f"   ROS 2 Control Status: {control_status['status']}")
            print(f"   Message: {control_status['message']}")
            print(f"   Executed actions: {len(control_status['executed_actions'])} actions")
    except httpx.HTTPStatusError as e:
        print(f"   ROS 2 Control failed: {e.response.status_code} - {e.response.text}")
        return

    # 4. Simulate Manipulation Tasks (if applicable, separate from ROS control for complex sequences)
    # This step might be redundant if ROS control fully handles manipulation, but kept for distinct API
    print("4. Sending planned actions for manipulation tasks...")
    try:
        async with httpx.AsyncClient() as client:
            manipulation_response = await client.post(
                f"{BASE_URL}/manipulation/perform-manipulation",
                json=planned_actions
            )
            manipulation_response.raise_for_status()
            manipulation_status = manipulation_response.json()
            print(f"   Manipulation Status: {manipulation_status['status']}")
            print(f"   Message: {manipulation_status['message']}")
            print(f"   Manipulated actions: {len(manipulation_status['manipulated_actions'])} actions")
    except httpx.HTTPStatusError as e:
        print(f"   Manipulation failed: {e.response.status_code} - {e.response.text}")
        return

    print(f"--- End-to-End Flow Simulation Complete for '{text_command}' ---")

async def main():
    # Example usage:
    await simulate_end_to_end_flow(
        audio_file_path="./mock_audio_grasp_red_block.wav",
        text_command="Grasp the red block and move it to the left."
    )
    print("\n")
    await simulate_end_to_end_flow(
        audio_file_path="./mock_audio_speak_hello.wav",
        text_command="Say hello world and then move forward."
    )

if __name__ == "__main__":
    asyncio.run(main())
