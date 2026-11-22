# Capítulo 5: Determinante Espectral y Localización sobre la Línea Crítica

## 5.1 Operador Resolvente y Determinante Espectral Regularizado
Sea $H = D + M_V$ el operador autoadjunto sobre el espacio de Hilbert $\mathcal{H}_0 = L^2((0,\infty), dx)$ introducido en el Capítulo 4. Para $s \in \mathbb{C}$ con $\operatorname{Re}(s) > 1$, definimos el operador resolvente $R(s) = \left(H - i\left(s - \frac{1}{2}\right)I\right)^{-1}$ y la función determinante espectral regularizada de Fredholm $\Delta(s) = \det_{\zeta}\left(H - i\left(s - \frac{1}{2}\right)I\right)$, definida mediante la regularización zeta del trazo del resolvente sobre el dominio denso $\mathcal{D}(H)$.

### Teorema 5.1 (Invariancia de la Línea Crítica por Autoadjunticidad)
Sea $s_0 \in \mathbb{C}$ un cero de la función determinante espectral $\Delta(s)$, es decir, $\Delta(s_0) = 0$. Si el operador $H$ es autoadjunto en $\mathcal{H}_0$, entonces la parte real de $s_0$ satisface necesariamente $\operatorname{Re}(s_0) = \frac{1}{2}$.

#### Demostración
Por la teoría espectral de operadores en espacios de Hilbert y las propiedades analíticas del determinante de Fredholm-zeta, la condición $\Delta(s_0) = 0$ es equivalente a la existencia de un autovector no nulo $\psi \in \mathcal{D}(H) \subset \mathcal{H}_0$, $\|\psi\|_{\mathcal{H}_0} \neq 0$, tal que:
$$\left(H - i\left(s_0 - \frac{1}{2}\right)I\right)\psi = 0 \implies H\psi = i\left(s_0 - \frac{1}{2}\right)\psi.$$

Descomponemos la variable compleja $s_0$ en sus partes real e imaginaria como $s_0 = \sigma_0 + i t_0$, donde $\sigma_0, t_0 \in \mathbb{R}$. Sustituyendo esta expresión en el escalar autovalor de $H$:
$$H\psi = i\left(\sigma_0 + i t_0 - \frac{1}{2}\right)\psi = \left(-t_0 + i\left(\sigma_0 - \frac{1}{2}\right)\right)\psi.$$

Definamos el escalar $\lambda_0 = -t_0 + i\left(\sigma_0 - \frac{1}{2}\right) \in \mathbb{C}$, de modo que $H\psi = \lambda_0 \psi$. Calculando el producto interno $\langle H\psi, \psi \rangle_{\mathcal{H}_0}$ y utilizando la propiedad de simetría hermitiana otorgada por la autoadjunticidad de $H$ ($H = H^*$ por el Teorema 4.1):
$$\lambda_0 \|\psi\|_{\mathcal{H}_0}^2 = \langle H\psi, \psi \rangle_{\mathcal{H}_0} = \langle \psi, H\psi \rangle_{\mathcal{H}_0} = \overline{\lambda_0} \|\psi\|_{\mathcal{H}_0}^2.$$

Dado que $\|\psi\|_{\mathcal{H}_0} > 0$, se deduce que $\lambda_0 = \overline{\lambda_0}$, por lo que $\lambda_0 \in \mathbb{R}$ y su parte imaginaria debe anularse idénticamente:
$$\operatorname{Im}(\lambda_0) = \sigma_0 - \frac{1}{2} = 0 \implies \sigma_0 = \frac{1}{2}.$$
Por consiguiente, $\operatorname{Re}(s_0) = \sigma_0 = \frac{1}{2}$, demostrando formalmente que todo cero del determinante espectral $\Delta(s)$ yace exactamente sobre la línea crítica. ◼