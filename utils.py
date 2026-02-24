def calculate_average(numbers):
    if not numbers:
        raise ValueError("Cannot calculate average of empty list")
    total = 0
    for num in numbers:
        total += num
    return total / len(numbers)

def get_user_name(user):
    if user is None:
        raise ValueError("User cannot be None")
    if "name" not in user:
        raise KeyError("User does not have a 'name' key")
    if user["name"] is None:
        raise ValueError("User name cannot be None")
    return user["name"].upper()