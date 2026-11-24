# Capítulo 4: Perturbación Invariante de Escala y Operador Espectral de Riemann

## 4.1 Operador Perturbado de Dilatación
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, consideramos el operador de dilatación autoadjunto $D = \overline{D_0}$ definido en el Capítulo 3. Definimos la familia de perturbaciones multiplicativas o potenciales aritméticos invariantes de escala $V: \mathcal{D}(V) \subset \mathcal{H}_0 \to \mathcal{H}_0$ mediante un operador multiplicativo actuando en la representación de Mellin $L^2(\mathbb{R}, d\gamma)$.

### Definición 4.1 (Espacio de Perturbaciones Espectrales $\mathcal{K}_\xi$)
Sea $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma(s/2) \zeta(s)$ la función Xi de Riemann completada para $s = \frac{1}{2} + i\gamma$ con $\gamma \in \mathbb{R}$. Definimos el operador multiplicativo no acotado $M_\xi$ sobre $L^2(\mathbb{R}, d\gamma)$ como
$$(M_\xi f)(\gamma) := \xi\left(\frac{1}{2} + i\gamma\right) f(\gamma), \quad \mathcal{D}(M_\xi) = \left\{ f \in L^2(\mathbb{R}, d\gamma) \;\middle|\; \xi\left(\frac{1}{2} + i\gamma\right) f(\gamma) \in L^2(\mathbb{R}, d\gamma) \right\}.$$
El operador espectral perturbado $H$ sobre $\mathcal{H}_0$ se define mediante el isomorfismo de Mellin $\mathcal{M}_{1/2}$ como $H := \mathcal{M}_{1/2}^* M_\xi \mathcal{M}_{1/2}$ con dominio $\mathcal{D}(H) = \mathcal{M}_{1/2}^* (\mathcal{D}(M_\xi))$.

### Lema 4.1 (Simetría Espectral y Ceros sobre la Línea Crítica)
El operador $H = \mathcal{M}_{1/2}^* M_\xi \mathcal{M}_{1/2}$ es un operador cerrado y densamente definido en $L^2(J, dx)$. El núcleo del operador $H$, $\operatorname{Ker}(H)$, contiene elementos no triviales en el sentido distribucional si y solo si existen valores $\gamma \in \mathbb{R}$ tales que $\xi\left(\frac{1}{2} + i\gamma\right) = 0$. Además, los ceros no triviales de $\zeta(s)$ sobre la línea crítica $\operatorname{Re}(s) = 1/2$ corresponden biyectivamente a los ceros del multiplicador espectral en el operador $H$.

#### Demostración
Puesto que $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ es una isometría unitaria, la acción de $H$ es unitariamente equivalente a la acción del operador de multiplicación $M_\xi$ en $L^2(\mathbb{R}, d\gamma)$. 

Sea $f \in \mathcal{D}(H)$ un elemento funcional tal que $H f = 0$. Por la propiedad de isometría unitaria de $\mathcal{M}_{1/2}$, esta condición es equivalente a:
$$\mathcal{M}_{1/2}(H f)(\gamma) = M_\xi (\mathcal{M}_{1/2} f)(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right) (\mathcal{M}_{1/2} f)(\gamma) = 0, \quad \text{casi en todas partes en } \mathbb{R}.$$
Dado que $\xi(s)$ es una función entera de orden 1 en el plano complejo $\mathbb{C}$, sus ceros sobre el eje real del espacio de Mellin son aislados. Para cualquier punto $\gamma_0 \in \mathbb{R}$ que satisfaga $\xi\left(\frac{1}{2} + i\gamma_0\right) = 0$, se verifica formalmente $M_\xi \delta(\gamma - \gamma_0) = 0$ en el espacio dual de funcional distribucional. 

Inversamente, si el multiplicador satisface $\xi\left(\frac{1}{2} + i\gamma\right) \neq 0$ para todo $\gamma \in \mathbb{R}$, el operador $M_\xi$ es inyectivo casi en todas partes respecto de la medida de Lebesgue $d\gamma$, implicando que $\operatorname{Ker}(M_\xi) = \{0\}$. Por lo tanto, la presencia de ceros de $\zeta(s)$ sobre la línea crítica $\operatorname{Re}(s) = 1/2$ determina exactamente el conjunto de anulación del operador multiplicativo espectral $H$.

En conclusión, la diagonalización de Mellin establece una equivalencia biyectiva entre los ceros no triviales de $\zeta(s)$ situados en la línea crítica y el espectro de anulación puntual del operador $H$ en el espacio de Hilbert. ◼