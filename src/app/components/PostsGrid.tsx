"use client";
import Masonry from "react-masonry-css";

const posts = [
    "https://imgs.search.brave.com/xf1upBGVhbHKgrCSfc1VhyQx4YITtm5CNmtnSB07DvQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYXJr/ZXRwbGFjZS5jYW52/YS5jb20vNUZJWkUv/TUFFRkQ3NUZJWkUv/MS90bC9jYW52YS1i/ZW5nYWwtY2F0LU1B/RUZENzVGSVpFLmpw/Zw",
    "https://imgs.search.brave.com/-xMk6xv8_szZsFIx-krxcwZ8nsl2E3dZVvsxt1f8l-w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L3ByZW1pdW0tcGhv/dG8vY2F0LWxvb2tp/bmctY2FtZXJhXzEy/MDUyNjMtMTcyMzUz/LmpwZz9zZW10PWFp/c19oeWJyaWQmdz03/NDAmcT04MA",
    "https://imgs.search.brave.com/b8jfL3jJgvXmd53YygshT3badAWxCbhPa9_Kuyon09k/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYXJr/ZXRwbGFjZS5jYW52/YS5jb20vTUFERjRB/UTU1MVUvMS90aHVt/Ym5haWxfbGFyZ2Uv/Y2FudmEtcmVkLWNh/dC1NQURGNEFRNTUx/VS5qcGc",
    "https://imgs.search.brave.com/49nFsUKd_kB_uVtlL_ChToFwhl7RtuBRTEwpcNmRJXo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L2ZyZWUtcGhvdG8v/Y2xvc2UtdXAtc2hv/dC1ncmF5LWNhdF8x/ODE2MjQtNTA1OTQu/anBnP3NlbXQ9YWlz/X2h5YnJpZCZ3PTc0/MCZxPTgw",
    "https://imgs.search.brave.com/gouIInZYreL_8t1ul5IKmfWwrtlrasOfWshnYRP9FGw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTQ0/MzU2Mjc0OC9waG90/by9jdXRlLWdpbmdl/ci1jYXQuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPXZ2TTk3/d1d6LWhNajdETHpm/cFlSbVkyVnN3VHFj/RkVLa0M0MzdoeG0z/Q2c9",
    "https://imgs.search.brave.com/iUwzdrjJ07inwdweBDC6BwPp_FKCnYVp_hQzyrzQfAU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L2ZyZWUtcGhvdG8v/c2VsZWN0aXZlLWZv/Y3VzLXNob3Qtc3Ry/aXBlZC1kb21lc3Rp/Yy1jYXQtbG9va2lu/Zy1kaXJlY3RseV8x/ODE2MjQtNDY3NjUu/anBnP3NlbXQ9YWlz/X2h5YnJpZCZ3PTc0/MCZxPTgw",
    "https://imgs.search.brave.com/xf1upBGVhbHKgrCSfc1VhyQx4YITtm5CNmtnSB07DvQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYXJr/ZXRwbGFjZS5jYW52/YS5jb20vNUZJWkUv/TUFFRkQ3NUZJWkUv/MS90bC9jYW52YS1i/ZW5nYWwtY2F0LU1B/RUZENzVGSVpFLmpw/Zw",
    "https://imgs.search.brave.com/I74ixEnovjlHOm8bY1B0bZ2o1zZWO8d2twW6g8QGvlo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L3ByZW1pdW0tcGhv/dG8vY2xvc2UtdXAt/d2hpdGUtY2F0LXMt/aGVhZC13aXRoLWJs/YWNrLXNwb3RzLXll/bGxvdy1leWVzXzE4/MDAzNC0yNy5qcGc_/c2VtdD1haXNfaHli/cmlkJnc9NzQwJnE9/ODA",
    "https://imgs.search.brave.com/xf1upBGVhbHKgrCSfc1VhyQx4YITtm5CNmtnSB07DvQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYXJr/ZXRwbGFjZS5jYW52/YS5jb20vNUZJWkUv/TUFFRkQ3NUZJWkUv/MS90bC9jYW52YS1i/ZW5nYWwtY2F0LU1B/RUZENzVGSVpFLmpw/Zw",
    "https://imgs.search.brave.com/-xMk6xv8_szZsFIx-krxcwZ8nsl2E3dZVvsxt1f8l-w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L3ByZW1pdW0tcGhv/dG8vY2F0LWxvb2tp/bmctY2FtZXJhXzEy/MDUyNjMtMTcyMzUz/LmpwZz9zZW10PWFp/c19oeWJyaWQmdz03/NDAmcT04MA",
    "https://imgs.search.brave.com/b8jfL3jJgvXmd53YygshT3badAWxCbhPa9_Kuyon09k/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYXJr/ZXRwbGFjZS5jYW52/YS5jb20vTUFERjRB/UTU1MVUvMS90aHVt/Ym5haWxfbGFyZ2Uv/Y2FudmEtcmVkLWNh/dC1NQURGNEFRNTUx/VS5qcGc",
    "https://imgs.search.brave.com/49nFsUKd_kB_uVtlL_ChToFwhl7RtuBRTEwpcNmRJXo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L2ZyZWUtcGhvdG8v/Y2xvc2UtdXAtc2hv/dC1ncmF5LWNhdF8x/ODE2MjQtNTA1OTQu/anBnP3NlbXQ9YWlz/X2h5YnJpZCZ3PTc0/MCZxPTgw",
    "https://imgs.search.brave.com/gouIInZYreL_8t1ul5IKmfWwrtlrasOfWshnYRP9FGw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTQ0/MzU2Mjc0OC9waG90/by9jdXRlLWdpbmdl/ci1jYXQuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPXZ2TTk3/d1d6LWhNajdETHpm/cFlSbVkyVnN3VHFj/RkVLa0M0MzdoeG0z/Q2c9",
    "https://imgs.search.brave.com/iUwzdrjJ07inwdweBDC6BwPp_FKCnYVp_hQzyrzQfAU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L2ZyZWUtcGhvdG8v/c2VsZWN0aXZlLWZv/Y3VzLXNob3Qtc3Ry/aXBlZC1kb21lc3Rp/Yy1jYXQtbG9va2lu/Zy1kaXJlY3RseV8x/ODE2MjQtNDY3NjUu/anBnP3NlbXQ9YWlz/X2h5YnJpZCZ3PTc0/MCZxPTgw",
    "https://imgs.search.brave.com/xf1upBGVhbHKgrCSfc1VhyQx4YITtm5CNmtnSB07DvQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYXJr/ZXRwbGFjZS5jYW52/YS5jb20vNUZJWkUv/TUFFRkQ3NUZJWkUv/MS90bC9jYW52YS1i/ZW5nYWwtY2F0LU1B/RUZENzVGSVpFLmpw/Zw",
    "https://imgs.search.brave.com/I74ixEnovjlHOm8bY1B0bZ2o1zZWO8d2twW6g8QGvlo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L3ByZW1pdW0tcGhv/dG8vY2xvc2UtdXAt/d2hpdGUtY2F0LXMt/aGVhZC13aXRoLWJs/YWNrLXNwb3RzLXll/bGxvdy1leWVzXzE4/MDAzNC0yNy5qcGc_/c2VtdD1haXNfaHli/cmlkJnc9NzQwJnE9/ODA"

]



export default function PostsGrid() {
    return (
        <div className="max-w-2xl mx-auto">
            <Masonry
                breakpointCols={{
                    default: 4,
                    860: 3,
                    500: 3
                }}
                className="flex -ml-4"
                columnClassName="pl-4">

                {posts.map(src => (
                    <div className="mb-4">
                        <img src={src} alt="" />
                    </div>
                ))}
            </Masonry>
        </div>
    );

}